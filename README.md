# Akola Janata Bank — Modern Secure Web Portal

A brand-new, zero-dependency, security-hardened full-stack web portal built for **The Akola Janata Commercial Co-Operative Bank Ltd., Akola** (Multistate Scheduled Co-operative Bank, Est. 1969, IFSC `AKJB0000001`).

## Features Included

- **Modern Institutional Design:** Deep Heritage Navy + Sovereign Gold palette, responsive mobile-first layout, crisp SVG crest & custom editorial visuals, print-ready acknowledgement receipts, keyboard-accessible global search (`Ctrl+K`).
- **Complete Verified Bank Information (from `akolajanata.bank.in`):**
  - **Home:** Key rates hero card, RBI Continuous Clearing announcement ticker, FY 2024–25 stats, quick actions, digital showcase, CDSL/SEBI/IPO advisories, latest notices.
  - **About Us & Heritage:** History since 20 Oct 1969, founders, milestones timeline, award, owned premises, 4 extension counters, regulatory identifiers.
  - **Financial Strength (As on 31 March 2025):** Full balance sheet KPIs, visual bar chart, 56-year growth comparison, archive of 8 Annual Reports (2018–2026).
  - **Governance:** 21 Board/CEO members + searchable directory of 36 Branch Chairmen.
  - **Deposits & FD Rates (w.e.f. 11/09/2026):** Savings, Current, FD (Simple & Compound), Saral Tax Saver 5-yr FD, RD, staff bonus notes.
  - **Loans & Advances (w.e.f. 01/10/2025):** Searchable/filterable matrix of all 23 loan categories across 6 amount slabs, CIBIL badges, penal charges (3% p.a. + 18% GST).
  - **Service Charges & Lockers:** Tabbed fee schedules (Lockers, DD/PO/TT, OBC, Cheque Return, Cheque Book, D-MAT/BSDA, Misc/Penal).
  - **Interactive Calculators:** Loan EMI Calculator (with rate presets & SVG donut chart) + Fixed Deposit Maturity Calculator (General, Senior, Staff).
  - **Digital Banking Hub:** AJCCB PayJan mobile app, Internet Banking portal link, **complete NEFT/RTGS/IMPS/UPI/CTS/DD pages** (fixing legacy 404 stubs), live **Positive Pay System** form backed by SQLite, ATM/SMS forms, CDSL D-MAT & Franking, PAN–Aadhaar u/s 139AA.
  - **Branches Directory:** All **37 branches** across Maharashtra (12 districts) & Madhya Pradesh (2 districts), State/District filters, instant search, copy email/IFSC, direct "Open A/C Here" pre-fill.
  - **Careers, Notices, Tenders, Unclaimed Deposits (DEAF) & Downloads:** 9 specialist roles (14 posts), valuer empanelment, premises tender, Marathi Re-KYC/Nomination notices, SARFAESI disclosure, 5-step DEAF claim guide, 20 forms/policies + 8 Annual Reports.
  - **Support, Customer Protect & Security:** 9-category urgent complaint ticketing + live status lookup, Level 1 & Level 2 escalation matrix, Fraud Liability table, 10 Cyber Safety rules, Feedback form, Privacy Policy.
- **Full 6-Step Open Account Portal (`#/open-account`):**
  1. Account Type (10 products) & Home Branch (all 37 branches)
  2. Personal Details (auto age calculation & Minor/Senior eligibility enforcement)
  3. KYC Identifiers (PAN regex, real **UIDAI Verhoeff Aadhaar checksum**, sandbox OTP flow, current/permanent address)
  4. Mode of Operation, Dynamic Multiple Nominees (enforces 100% total share & minor guardian) & Banking Services
  5. KYC Document Uploads (strict `.pdf`/`.jpg`/`.png` ≤ 2 MB + **server-side magic-byte check**) & FATCA/PEP/KYC declarations
  6. Review, Submit to SQLite, Printable Receipt (`AJCCB-YYYY-XXXXXX`) & Live Status Tracker

## Security Controls

- Zero external npm dependencies (no third-party supply-chain risk).
- Built-in **Node.js SQLite** (`node:sqlite`, WAL mode) with parameterized prepared statements (SQL injection immune).
- **AES-256-GCM** encryption at rest for PAN & Aadhaar; **masked** in all responses & status lookups.
- **CSRF protection** (`X-CSRF-Token` verified via `crypto.timingSafeEqual` against `HttpOnly; SameSite=Strict` session cookie).
- **Strict HTTP security headers:** `Content-Security-Policy` (`default-src 'self'`, no inline scripts), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP.
- **Sliding-window per-IP rate limiting** on all POST & status endpoints.
- **Enumeration resistance** on application/ticket lookups (requires Reference ID + last 4 digits of registered mobile).
- **Magic-byte signature verification** for uploaded KYC files stored outside `public/` under random UUID names.
- **XSS-safe rendering** via strict `escapeHtml()` on every dynamic value.

## Running Locally

Requires **Node.js >= 22.5** (tested on Node v24.18.0).

```bash
cd akola-janata-bank-web
node server.mjs
```

Open **http://127.0.0.1:3000** in your browser.

### Run Automated Security & API Tests

```bash
node scripts/verify.mjs
```

### Production Notes

Copy `.env.example` to `.env` and configure:
- `DATA_ENCRYPTION_KEY` (64 hex chars / 32 bytes)
- `SECURE_COOKIES=true` behind HTTPS TLS termination
- Replace the sandbox OTP generator in `open-account.js` with your licensed DLT SMS gateway API before public launch.
