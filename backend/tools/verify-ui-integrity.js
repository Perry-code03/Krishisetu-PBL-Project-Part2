/**
 * KrishiSetu UI, Timeline & Safe Browsing Integrity Verification Script
 * Verifies:
 * 1. Two-row .card-footer-primary / .card-footer-secondary markup in app.js & loans-app.js
 * 2. Clean step numbers inside .procedure-step-badge (no 'Step ' + p.step inside badge)
 * 3. No rocket emoji in modalProcedureTitle across HTML & JS
 * 4. Zero window.prompt() calls in login.html / signup.html / js/
 * 5. Zero insecure http:// external links (excluding localhost dev API fallback & SVG xmlns)
 * 6. All main HTML pages contain the non-government academic disclaimer
 * 7. vercel.json contains HSTS, Permissions-Policy, CSP; robots.txt & .well-known/security.txt exist
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..', '..');

const appJs = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
const loansAppJs = fs.readFileSync(path.join(root, 'js', 'loans-app.js'), 'utf8');
const styleCss = fs.readFileSync(path.join(root, 'css', 'style.css'), 'utf8');
const loginHtml = fs.readFileSync(path.join(root, 'login.html'), 'utf8');
const signupHtml = fs.readFileSync(path.join(root, 'signup.html'), 'utf8');

// 1. Two-row card footer markup
assert.ok(appJs.includes('card-footer-primary') && appJs.includes('card-footer-secondary'), 'app.js missing two-row card footer');
assert.ok(loansAppJs.includes('card-footer-primary') && loansAppJs.includes('card-footer-secondary'), 'loans-app.js missing two-row card footer');
assert.ok(styleCss.includes('.card-footer-primary') && styleCss.includes('.card-footer-secondary'), 'style.css missing two-row card footer styles');

// 2. Timeline badges render step number only + kicker label
assert.ok(appJs.includes('<div class="procedure-step-badge">${p.step}</div>'), 'app.js badge must render only p.step');
assert.ok(appJs.includes('procedure-step-kicker'), 'app.js missing procedure-step-kicker');
assert.ok(loansAppJs.includes('<div class="procedure-step-badge">${p.step}</div>'), 'loans-app.js badge must render only p.step');
assert.ok(loansAppJs.includes('procedure-step-kicker'), 'loans-app.js missing procedure-step-kicker');

// 3. No rocket emoji in modalProcedureTitle
const htmlFiles = fs.readdirSync(root).filter(f => f.endsWith('.html'));
for (const file of htmlFiles) {
  const c = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(!c.includes('🚀 Step-by-Step'), `${file} still contains rocket emoji in modal heading`);
}
assert.ok(!appJs.includes('🚀 Step-by-Step') && !appJs.includes('🚀 चरण-दर-चरण'), 'app.js still contains rocket emoji in modalProcedureTitle');

// 4. Zero window.prompt()
assert.ok(!/\bprompt\s*\(/.test(loginHtml), 'login.html must not use window.prompt()');
assert.ok(!/\bprompt\s*\(/.test(signupHtml), 'signup.html must not use window.prompt()');

// 5. Zero insecure http:// external links (excluding localhost & SVG xmlns)
const checkHttp = (file, content) => {
  const matches = content.match(/http:\/\/[^\s"'`<>]+/g) || [];
  const bad = matches.filter(u => !u.startsWith('http://localhost') && !u.startsWith('http://127.0.0.1') && !u.startsWith('http://www.w3.org/'));
  assert.strictEqual(bad.length, 0, `${file} has insecure http:// links: ${bad.join(', ')}`);
};
for (const file of htmlFiles) {
  checkHttp(file, fs.readFileSync(path.join(root, file), 'utf8'));
}
for (const jsFile of fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js'))) {
  checkHttp(`js/${jsFile}`, fs.readFileSync(path.join(root, 'js', jsFile), 'utf8'));
}

// 6. Academic non-government disclaimer across HTML pages
for (const file of htmlFiles) {
  if (file === 'loan-eligibility.html' || /^google[a-f0-9]+\.html$/i.test(file)) continue; // redirect stub / GSC verification file
  const c = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(
    c.includes('Independent Academic PBL Project') || c.includes('Independent Student PBL Project'),
    `${file} missing non-government academic disclaimer`
  );
}

// 7. Security headers & crawler transparency files
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const hdrKeys = vercel.headers[0].headers.map(h => h.key);
assert.ok(hdrKeys.includes('Strict-Transport-Security'), 'vercel.json missing HSTS');
assert.ok(hdrKeys.includes('Permissions-Policy'), 'vercel.json missing Permissions-Policy');
assert.ok(hdrKeys.includes('Content-Security-Policy'), 'vercel.json missing CSP');
assert.ok(fs.existsSync(path.join(root, 'robots.txt')), 'robots.txt missing');
assert.ok(fs.existsSync(path.join(root, '.well-known', 'security.txt')), '.well-known/security.txt missing');

// 8. Top-nav Check Eligibility cleanup & intact farmland isoFarmBlocks
for (const file of ['index.html', 'schemes.html', 'loans.html', 'eligibility.html', 'compare.html', 'dashboard.html', 'locator.html']) {
  const c = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(!c.includes('navCheckEligibility') && !c.includes('navLoanEligibility'), `${file} still contains removed top-nav Check Eligibility button`);
  assert.ok(c.includes('id="sideNavPanel"') && c.includes('data-i18n="navEligibility"'), `${file} missing sidebar Eligibility Checker link`);
}
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(indexHtml.includes('data-i18n="heroEligBtn"'), 'index.html missing hero Check My Eligibility CTA');
assert.ok(indexHtml.includes('class="iso-farm-terrain"') && !indexHtml.includes('iso-wireframe-chassis'), 'index.html must use iso-farm-terrain instead of iso-wireframe-chassis');
assert.ok(indexHtml.includes('id="isoFarmBlocks"') && indexHtml.includes('id="voltConnectorPath"') && indexHtml.includes('id="voltConnectorDot"'), 'index.html missing interactive SVG hooks');
for (const id of ['pm-kisan', 'pmfby', 'pm-kusum', 'kcc', 'smam', 'pkvy']) {
  assert.ok(indexHtml.includes(`data-scheme-id="${id}"`), `index.html missing iso-scheme-block for ${id}`);
}

// 9. Scheme Comparison button single-line parity
assert.ok(indexHtml.includes('class="btn-outline cap-compare-btn"'), 'index.html missing scoped .cap-compare-btn on Card 2');
assert.ok(styleCss.includes('.cap-compare-btn'), 'style.css missing .cap-compare-btn rule');
assert.ok(appJs.includes('cap2Btn: "Compare Matrix →"') && appJs.includes('cap2Btn: "योजना तुलना करें →"'), 'app.js missing concise cap2Btn labels');

// 10. Eligibility Step 1 alignment & stepper track centering
const eligHtml = fs.readFileSync(path.join(root, 'eligibility.html'), 'utf8');
assert.ok(eligHtml.includes('class="wiz-field-col"') && eligHtml.includes('class="wiz-field-full"'), 'eligibility.html missing Step 1 alignment wrappers');
assert.ok(eligHtml.includes('class="wiz-helper-note"'), 'eligibility.html missing Step 1 helper note');
assert.ok(styleCss.includes('#wizardStep1 .form-input') && styleCss.includes('left: 56px;'), 'style.css missing Step 1 46px height or centered stepper track');

console.log('ALL UI, TIMELINE & SAFE BROWSING INTEGRITY CHECKS PASSED:', {
  htmlFilesChecked: htmlFiles.length,
  securityHeaders: hdrKeys.length
});
