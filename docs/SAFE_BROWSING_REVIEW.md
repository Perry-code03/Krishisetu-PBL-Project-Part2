# Google Safe Browsing Review & Appeal Guide

This document summarizes the remediations applied to `https://krishisetu-pbl-project-part2.vercel.app` to eliminate false-positive Social Engineering / Deceptive Site warnings.

## 1. Root Causes Identified & Resolved
1. **Official-Sounding Branding Above Auth Forms:**
   - Replaced `"National Agricultural Welfare Information & Application Guidance Platform"` in the top utility bar on all pages with `"KrishiSetu — Independent Academic PBL Project · Farmer Scheme & Loan Guidance Directory (Not an Official Government Portal)"`.
2. **Missing Non-Government Disclaimer on Auth Pages & Global Footer:**
   - Added `.academic-disclaimer-banner` directly above the forms in `login.html` and `signup.html`, clarifying that KrishiSetu is an independent student PBL directory with demo-only local profiles and is **not** affiliated with the Government of India or any bank.
   - Replaced `farmer@krishisetu.in` placeholder with `demo.student@example.com` and relabeled auth headings to **Demo Workspace Sign In / Registration (Local Profile)**.
   - Added `.footer-academic-notice` to the global footer across all pages.
3. **`window.prompt()` on `login.html`:**
   - Removed the browser `prompt()` dialog from the "Forgot?" handler and replaced it with a static inline notice (`#forgotPasswordNotice`).
4. **Missing Security & Transparency Signals:**
   - Added `Strict-Transport-Security`, `Permissions-Policy`, and `Content-Security-Policy` headers in `vercel.json`.
   - Added `robots.txt` (`Disallow: /login.html`, `Disallow: /signup.html`) and `.well-known/security.txt`.
   - Audited all external links across HTML and JS to enforce `https://` and `rel="noopener noreferrer"`.

## 2. How to Request Re-Review
1. **Google Search Console (Recommended):**
   - Open Google Search Console for `https://krishisetu-pbl-project-part2.vercel.app`.
   - Go to **Security & Manual Actions → Security Issues**.
   - Click **Request a Review** and paste the statement below.
2. **Google Safe Browsing Error Report:**
   - Visit `https://safebrowsing.google.com/safebrowsing/report_error/` and submit `https://krishisetu-pbl-project-part2.vercel.app`.

### Ready-to-Paste Review Statement
> KrishiSetu (`https://krishisetu-pbl-project-part2.vercel.app`) is an open-source academic student Problem-Based Learning (PBL) project (`https://github.com/Perry-code03/Krishisetu-PBL-Project-Part2`) serving as an informational directory of Indian agricultural schemes and loans. All official applications link directly out to verified `.gov.in` and bank portals. We have updated every page header and footer to clearly state that this is an independent academic directory (not an official government portal), added prominent demo-only disclaimers on `login.html` and `signup.html`, removed `window.prompt()` from `login.html`, added `robots.txt` (disallowing indexing of auth demo pages) and `.well-known/security.txt`, and hardened `vercel.json` with HSTS, CSP, and Permissions-Policy headers. Please re-crawl and clear the warning.
