/**
 * Smoke & Non-Regression Verification for Unified Eligibility Checker (Schemes + Loans)
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const root = path.resolve(__dirname, '..', '..');

// 1. Verify zero active references to loan-eligibility.html outside loan-eligibility.html
const htmlFiles = fs.readdirSync(root).filter(f => f.endsWith('.html'));
const badRefs = [];
for (const file of htmlFiles) {
  if (file === 'loan-eligibility.html') continue;
  const content = fs.readFileSync(path.join(root, file), 'utf8');
  if (content.includes('loan-eligibility.html')) {
    badRefs.push(file);
  }
}
assert.strictEqual(badRefs.length, 0, `Found unexpected loan-eligibility.html links in: ${badRefs.join(', ')}`);

// 2. Verify loan-eligibility.html redirects to eligibility.html?focus=loans
const redirectHtml = fs.readFileSync(path.join(root, 'loan-eligibility.html'), 'utf8');
assert.ok(redirectHtml.includes('eligibility.html?focus=loans'), 'Redirect file missing target URL');

// 3. Load loans-data.js + loans-app.js in sandboxed VM and verify scoreLoansForProfile
const loansData = require(path.join(root, 'js', 'loans-data.js'));
assert.strictEqual(loansData.LOANS_DATA.length, 17, 'Expected 17 loans');
assert.strictEqual(loansData.LOAN_CATEGORIES.length, 11, 'Expected 11 loan categories');

const sandbox = {
  window: {},
  localStorage: {
    _s: {},
    getItem(k) { return this._s[k] || null; },
    setItem(k, v) { this._s[k] = String(v); }
  },
  document: {
    addEventListener: () => {},
    getElementById: () => null,
    querySelectorAll: () => []
  },
  LOANS_DATA: loansData.LOANS_DATA,
  LOAN_CATEGORIES: loansData.LOAN_CATEGORIES,
  URLSearchParams
};
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(root, 'js', 'loans-app.js'), 'utf8'), sandbox);

assert.strictEqual(typeof sandbox.scoreLoansForProfile, 'function', 'scoreLoansForProfile must be exported');

// Persona A: Landless tenant farmer seeking crop credit
const tenantMatches = sandbox.scoreLoansForProfile({
  landSize: 0,
  tenure: 'tenant_sharecropper',
  purpose: 'crop_cultivation',
  collateralPref: 'collateral_free_preferred',
  hasKcc: 'no'
}, 'en');
assert.strictEqual(tenantMatches.length, 6);
assert.ok(tenantMatches.some(m => m.loan.id === 'nabard-jlg-tenant-credit'), 'Tenant persona should match JLG credit');

// Persona B: Dairy entrepreneur seeking infrastructure financing
const dairyMatches = sandbox.scoreLoansForProfile({
  landSize: 2.0,
  tenure: 'fpo_shg',
  purpose: 'livestock_dairy_fisheries',
  amount: '10lakh_to_2cr',
  collateralPref: 'land_or_asset_available',
  hasKcc: 'yes'
}, 'hi');
assert.strictEqual(dairyMatches.length, 6);
assert.ok(dairyMatches[0].loan.category === 'Livestock, Dairy & Fisheries', 'Dairy persona top match should be Livestock/Dairy');
assert.ok(dairyMatches[0].reasons.length > 0, 'Reasons should be populated in Hindi');

console.log('ALL UNIFIED ELIGIBILITY VERIFICATION CHECKS PASSED:', {
  htmlFilesChecked: htmlFiles.length,
  loansCount: loansData.LOANS_DATA.length,
  tenantTopLoan: tenantMatches[0].loan.code,
  dairyTopLoan: dairyMatches[0].loan.code
});
