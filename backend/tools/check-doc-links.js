/**
 * KrishiSetu — Live Official Documentation & Portal Link Auditor
 * Audits all URLs across js/schemes-data.js (36 schemes) and js/loans-data.js (17 loans).
 * Detects HTTP 404/410/5xx, DNS/network errors, PDF soft-404s (HTML returned for .pdf),
 * and HTML soft-404 error bodies ("404 - File or directory not found", "Page Not Found", etc.).
 * Flags 403/429 WAF/bot-blocking separately as WARN.
 */

const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

const root = path.resolve(__dirname, '..', '..');

function loadSchemes() {
  const raw = fs.readFileSync(path.join(root, 'js', 'schemes-data.js'), 'utf8');
  const start = raw.indexOf('const SCHEMES_DATA = ');
  const end = raw.indexOf('const SCHEME_CATEGORIES');
  const arrCode = raw.slice(start + 'const SCHEMES_DATA = '.length, end).trim().replace(/;\s*$/, '');
  return eval('(' + arrCode + ')');
}

function loadLoans() {
  const { LOANS_DATA } = require(path.join(root, 'js', 'loans-data.js'));
  return LOANS_DATA;
}

const BROWSER_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml,application/pdf;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
  'Range': 'bytes=0-2048'
};

async function readFirst2KB(response) {
  if (!response.body) return '';
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (total < 2048) {
      const { value, done } = await reader.read();
      if (done || !value) break;
      chunks.push(value);
      total += value.byteLength;
    }
  } catch (e) {
    // Stream abort after reading 2KB is expected
  } finally {
    try { await reader.cancel(); } catch (e) {}
  }
  const buf = Buffer.concat(chunks.map(c => Buffer.from(c)));
  return buf.slice(0, 2048).toString('utf8');
}

function classifyResponse(url, status, contentType, snippet) {
  const snippetLower = (snippet || '').toLowerCase();
  const ct = (contentType || '').toLowerCase();

  if ([404, 410, 500, 502, 503].includes(status)) {
    return { state: 'BROKEN', status, contentType: ct, reason: `HTTP ${status}` };
  }
  if (status === 403 || status === 429) {
    return { state: 'WARN', status, contentType: ct, reason: `HTTP ${status} (WAF/bot-block)` };
  }
  if (status >= 400) {
    return { state: 'BROKEN', status, contentType: ct, reason: `HTTP ${status}` };
  }

  const isPdfUrl = /\.pdf(\?|#|$)/i.test(url);
  if (isPdfUrl && ct.includes('text/html')) {
    return { state: 'BROKEN', status, contentType: ct, reason: 'Soft-404: .pdf returned text/html' };
  }

  if (
    ct.includes('text/html') &&
    (snippetLower.includes('404 - file or directory not found') ||
      snippetLower.includes('page not found') ||
      snippetLower.includes('resource cannot be found') ||
      snippetLower.includes('the resource you are looking for has been removed'))
  ) {
    return { state: 'BROKEN', status, contentType: ct, reason: 'Soft-404 HTML error body' };
  }

  return { state: 'OK', status, contentType: ct, reason: isPdfUrl ? 'PDF OK' : 'OK' };
}

function checkWithCurlSchannel(url) {
  return new Promise((resolve) => {
    const args = [
      '-s', '-L', '--max-time', '15',
      '-A', BROWSER_HEADERS['User-Agent'],
      '-r', '0-2048',
      '-D', '-',
      url
    ];
    execFile('curl.exe', args, { encoding: 'utf8', maxBuffer: 1024 * 1024 }, (err, stdout) => {
      if (err && !stdout) {
        return resolve({ state: 'BROKEN', status: 0, contentType: '', reason: `curl fallback failed: ${err.message}` });
      }
      const raw = stdout || '';
      const headerBlocks = raw.split(/\r?\n\r?\n/);
      let lastHeaderBlock = '';
      let bodyStartIdx = 0;
      let pos = 0;
      for (const block of headerBlocks) {
        if (/^HTTP\/\d/i.test(block.trim())) {
          lastHeaderBlock = block;
          pos += block.length + 4;
          bodyStartIdx = pos;
        } else {
          break;
        }
      }
      const statusMatch = lastHeaderBlock.match(/^HTTP\/[\d.]+\s+(\d{3})/im);
      const status = statusMatch ? parseInt(statusMatch[1], 10) : 0;
      const ctMatch = lastHeaderBlock.match(/^content-type:\s*([^\r\n;]+)/im);
      const contentType = ctMatch ? ctMatch[1].trim() : '';
      const snippet = raw.slice(bodyStartIdx, bodyStartIdx + 2048);
      if (!status) {
        return resolve({ state: 'BROKEN', status: 0, contentType: '', reason: 'curl fallback: no HTTP status' });
      }
      resolve(classifyResponse(url, status, contentType, snippet));
    });
  });
}

async function checkSingleUrl(url, attempt = 1, useRange = true) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  const headers = useRange ? BROWSER_HEADERS : (() => {
    const { Range, ...rest } = BROWSER_HEADERS;
    return rest;
  })();
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers,
      redirect: 'follow',
      signal: controller.signal
    });
    clearTimeout(timer);

    if (res.status === 416 && useRange) {
      try { await res.body?.cancel(); } catch (e) {}
      return checkSingleUrl(url, attempt, false);
    }

    const status = res.status;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const snippet = await readFirst2KB(res);
    return classifyResponse(url, status, contentType, snippet);
  } catch (err) {
    clearTimeout(timer);
    if (attempt === 1 && (err.name === 'AbortError' || String(err.code || '').includes('TIMEOUT'))) {
      return checkSingleUrl(url, 2, useRange);
    }
    const causeCode = err.cause?.code || '';
    if (
      process.platform === 'win32' &&
      (causeCode === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' ||
        causeCode === 'UNABLE_TO_GET_ISSUER_CERT_LOCALLY' ||
        causeCode === 'UNABLE_TO_GET_ISSUER_CERT')
    ) {
      return checkWithCurlSchannel(url);
    }
    const msg = err.cause ? `${err.message} (${err.cause.code || err.cause.message})` : err.message;
    return { state: 'BROKEN', status: 0, contentType: '', reason: msg };
  }
}

async function runPool(items, concurrency, fn) {
  const results = new Map();
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const current = items[idx++];
      results.set(current, await fn(current));
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return results;
}

async function main() {
  const schemes = loadSchemes();
  const loans = loadLoans();

  const entries = [];
  const addUrl = (groupCode, name, field, url) => {
    if (!url) return;
    entries.push({ groupCode, name, field, url: url.trim() });
  };

  for (const s of schemes) {
    addUrl(s.code, s.name, 'officialUrl', s.officialUrl);
    addUrl(s.code, s.name, 'sourceUrl', s.sourceUrl);
    addUrl(s.code, s.name, 'applyUrl', s.applyUrl);
    for (const d of s.officialDocuments || []) {
      addUrl(s.code, s.name, `doc:${d.title}`, d.url);
    }
  }

  for (const l of loans) {
    addUrl(l.code, l.name, 'officialUrl', l.officialUrl);
    addUrl(l.code, l.name, 'sourceUrl', l.sourceUrl);
    addUrl(l.code, l.name, 'applyUrl', l.applyUrl);
    for (const d of l.officialDocuments || []) {
      addUrl(l.code, l.name, `doc:${d.title}`, d.url);
    }
  }

  const uniqueUrls = [...new Set(entries.map(e => e.url))];
  console.log(`Auditing ${uniqueUrls.length} unique URLs across ${schemes.length} schemes and ${loans.length} loans...\n`);

  const urlResults = await runPool(uniqueUrls, 8, checkSingleUrl);

  let okCount = 0;
  let warnCount = 0;
  let brokenCount = 0;

  const grouped = new Map();
  for (const e of entries) {
    const res = urlResults.get(e.url);
    if (!grouped.has(e.groupCode)) grouped.set(e.groupCode, []);
    grouped.get(e.groupCode).push({ ...e, ...res });
  }

  for (const [code, list] of grouped.entries()) {
    const issues = list.filter(x => x.state !== 'OK');
    if (issues.length === 0) {
      okCount += list.length;
      continue;
    }
    console.log(`[${code}] ${list[0].name}`);
    for (const item of list) {
      if (item.state === 'OK') {
        okCount++;
      } else if (item.state === 'WARN') {
        warnCount++;
        console.log(`  WARN   (${item.status}) [${item.field}] ${item.url} -> ${item.reason}`);
      } else {
        brokenCount++;
        console.log(`  BROKEN (${item.status}) [${item.field}] ${item.url} -> ${item.reason}`);
      }
    }
  }

  console.log('\n--- Audit Summary ---');
  console.log(`Schemes: ${schemes.length} | Loans: ${loans.length} | Unique URLs: ${uniqueUrls.length}`);
  console.log(`Total References: ${entries.length} | OK: ${okCount} | WARN (403/429): ${warnCount} | BROKEN: ${brokenCount}`);

  if (brokenCount > 0) {
    process.exitCode = 1;
  }
}

main();
