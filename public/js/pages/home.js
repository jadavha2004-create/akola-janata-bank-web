import { escapeHtml, icon } from "../utils.js";

export function renderHome(data, container) {
  const { announcements, investorAdvisories, deposits, loans, identity } = data;
  let tickerIdx = 0;

  container.innerHTML = `
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="container hero-inner">
        <div>
          <div class="hero-eyebrow">${escapeHtml(identity.name)}</div>
          <h1>Trusted Banking,<br>Rebuilt for Security &amp; Speed.</h1>
          <p class="hero-lead">
            Serving citizens, traders, professionals, and MSMEs across Maharashtra and Madhya Pradesh with 37 computerized branches, competitive deposit &amp; loan rates, and DICGC-insured safety.
          </p>
          <div class="hero-ctas">
            <a href="#/open-account" class="btn btn-gold btn-lg">${icon("userPlus")} Open Account Online</a>
            <a href="https://netbanking.akolajanata.bank.in/retailbanking/lhome.do" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-light btn-lg">Net Banking Login ↗</a>
            <a href="#/calculators" class="btn btn-ghost-light btn-lg">${icon("calc")} EMI &amp; FD Calc</a>
          </div>
          <div class="hero-badges">
            <span>✓ <strong>IFSC:</strong> ${escapeHtml(identity.ifscMain)}</span>
            <span>✓ <strong>DICGC</strong> Insured up to ₹5 Lakh</span>
            <span>✓ <strong>56+ Years</strong> Continuous Profit</span>
          </div>
        </div>

        <aside class="hero-rate-card" aria-label="Current interest rate highlights">
          <h2><span>Key Rates Snapshot</span><span class="pill pill-gold">Verified</span></h2>
          <div class="hero-rate-row">
            <div>
              <span class="hero-rate-label">Fixed Deposit (Above 5–10 Yrs)</span>
              <span class="hero-rate-sub">Senior Citizen · w.e.f. ${escapeHtml(deposits.effectiveDate)}</span>
            </div>
            <div class="hero-rate-val">7.25% <small>p.a.</small></div>
          </div>
          <div class="hero-rate-row">
            <div>
              <span class="hero-rate-label">Housing Loan (Fixed)</span>
              <span class="hero-rate-sub">Personal residence · w.e.f. ${escapeHtml(loans.effectiveDate)}</span>
            </div>
            <div class="hero-rate-val">8.50% <small>p.a.</small></div>
          </div>
          <div class="hero-rate-row">
            <div>
              <span class="hero-rate-label">Four-Wheeler Car Loan</span>
              <span class="hero-rate-sub">Personal Car / Jeep</span>
            </div>
            <div class="hero-rate-val">8.00% <small>p.a.</small></div>
          </div>
          <div class="hero-rate-row">
            <div>
              <span class="hero-rate-label">Doctors Term Loan</span>
              <span class="hero-rate-sub">₹20 Cr &amp; above (up to 9.00% below ₹5 Cr)</span>
            </div>
            <div class="hero-rate-val">7.90% <small>p.a.</small></div>
          </div>
          <div class="hero-rate-row">
            <div>
              <span class="hero-rate-label">Savings Account</span>
              <span class="hero-rate-sub">DICGC Protected</span>
            </div>
            <div class="hero-rate-val">2.50% <small>p.a.</small></div>
          </div>
          <div class="mt-3" style="display:flex; gap:10px;">
            <a href="#/deposits" class="btn btn-ghost-light btn-sm" style="flex:1;">All Deposit Rates</a>
            <a href="#/loans" class="btn btn-gold btn-sm" style="flex:1;">All Loan Rates</a>
          </div>
        </aside>
      </div>
    </section>

    <!-- Announcement Ticker -->
    <div class="ticker-bar" role="region" aria-label="Latest bank announcements">
      <div class="container ticker-inner">
        <span class="ticker-tag" id="ticker-tag">${escapeHtml(announcements[0].tag)}</span>
        <span class="ticker-text" id="ticker-text"><strong>${escapeHtml(announcements[0].title)}:</strong> ${escapeHtml(announcements[0].text)}</span>
        <div class="ticker-controls">
          <button type="button" class="ticker-btn" id="ticker-prev" aria-label="Previous announcement">‹</button>
          <button type="button" class="ticker-btn" id="ticker-next" aria-label="Next announcement">›</button>
        </div>
      </div>
    </div>

    <!-- Financial Strength Band -->
    <section class="stats-band" aria-label="Financial strength as on 31 March 2025">
      <div class="container stats-grid">
        <div class="stat-card">
          <div class="stat-value">₹2,071.82 Cr</div>
          <div class="stat-label">Working Capital</div>
          <div class="stat-note">As on 31 March 2025</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">₹1,706.60 Cr</div>
          <div class="stat-label">Total Deposits</div>
          <div class="stat-note">DICGC Insured up to ₹5 Lakh</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">₹959.82 Cr</div>
          <div class="stat-label">Loans &amp; Advances</div>
          <div class="stat-note">C/D Ratio: 56.24%</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">37 Branches</div>
          <div class="stat-label">+ 4 Extension Counters</div>
          <div class="stat-note">69,678 Shareholders · 446 Staff</div>
        </div>
      </div>
    </section>

    <!-- Quick Actions -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="section-eyebrow">Quick Access</div>
            <h2>Everything You Need, One Click Away</h2>
          </div>
        </div>
        <div class="quick-actions-grid">
          <a href="#/open-account" class="quick-action"><span class="icon-tile emerald">${icon("userPlus")}</span><span>Open Account</span></a>
          <a href="#/deposits" class="quick-action"><span class="icon-tile gold">${icon("piggy")}</span><span>FD &amp; Deposits</span></a>
          <a href="#/loans" class="quick-action"><span class="icon-tile">${icon("home")}</span><span>Loan Rates</span></a>
          <a href="#/calculators" class="quick-action"><span class="icon-tile">${icon("calc")}</span><span>Calculators</span></a>
          <a href="#/branches" class="quick-action"><span class="icon-tile gold">${icon("mapPin")}</span><span>37 Branches</span></a>
          <a href="#/support" class="quick-action"><span class="icon-tile emerald">${icon("shield")}</span><span>Customer Protect</span></a>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="section-eyebrow">Deposits &amp; Credit</div>
            <h2>Banking Built Around Every Goal</h2>
            <p>Transparent interest rates, clearly disclosed charges, and RBI-compliant fair lending practices.</p>
          </div>
          <a href="#/open-account" class="btn btn-primary">Start New Application →</a>
        </div>
        <div class="grid-3">
          <article class="card card-hover">
            <span class="icon-tile gold">${icon("piggy")}</span>
            <h3>Fixed &amp; Tax-Saving Deposits</h3>
            <p>Choose tenures from 1 day to 10 years under simple or compound interest, plus 5-year Saral Tax Saving FD.</p>
            <ul class="card-feature-list">
              <li>Up to <strong>6.75% p.a.</strong> (General) / <strong>7.25% p.a.</strong> (Senior)</li>
              <li>Staff / Ex-staff receive +1.00% bonus*</li>
              <li>Loan against FDR at 0.50%–1.00% above FD rate</li>
            </ul>
            <div class="mt-3"><a href="#/deposits" class="btn btn-outline btn-sm">Explore Deposit Schemes</a></div>
          </article>

          <article class="card card-hover">
            <span class="icon-tile">${icon("home")}</span>
            <h3>Home, Vehicle &amp; Education Loans</h3>
            <p>Affordable financing for residential homes, vehicles, higher education, solar energy (Saur Urja), and personal needs.</p>
            <ul class="card-feature-list">
              <li>Housing Fixed: <strong>8.50%</strong> · Floating: <strong>9.00%</strong></li>
              <li>4-Wheeler Car Loan: <strong>8.00%</strong> · EV/Comm: <strong>9.00%</strong></li>
              <li>Education: <strong>9.00%</strong> · Saur Urja: <strong>9.50%</strong></li>
            </ul>
            <div class="mt-3"><a href="#/loans" class="btn btn-outline btn-sm">Compare All 23 Loan Lines</a></div>
          </article>

          <article class="card card-hover">
            <span class="icon-tile emerald">${icon("trending")}</span>
            <h3>Business, MSME &amp; Gold Credit</h3>
            <p>Working capital limits, SSI term loans, NABARD godown construction, pledge loans, and quick gold/silver loans.</p>
            <ul class="card-feature-list">
              <li>SSI / Professional Term Loan: <strong>9.00% p.a.</strong></li>
              <li>Gold &amp; Silver Fixed / EMI: <strong>9.25% p.a.</strong></li>
              <li>Warehouse Receipt Pledge: <strong>9.50% p.a.</strong></li>
            </ul>
            <div class="mt-3"><a href="#/loans?group=Business+%26+Industrial" class="btn btn-outline btn-sm">View Business Credit</a></div>
          </article>
        </div>
      </div>
    </section>

    <!-- Digital Banking Showcase -->
    <section class="section">
      <div class="container split-showcase">
        <div class="showcase-img-wrap">
          <img src="/assets/digital-banking.jpg" alt="Modern smartphone digital banking with contactless bank card">
        </div>
        <div>
          <div class="section-eyebrow">Digital Banking Suite</div>
          <h2 style="font-size:clamp(1.5rem,2.6vw,2.15rem); margin:0 0 12px; color:var(--navy-900);">Secure 24×7 Banking, Wherever You Are</h2>
          <p class="text-muted">Manage everyday transfers, check balances, verify cheques with Positive Pay, or access CDSL Demat services — all protected by strong cyber safety standards.</p>
          <div class="grid-2 mt-3" style="gap:12px;">
            <a href="#/digital?tab=payjan" class="card card-hover" style="padding:14px;">
              <strong style="color:var(--navy-900);">AJCCB PayJan App</strong>
              <p style="font-size:0.82rem; margin-top:4px;">IMPS, NEFT &amp; intra-bank 24×7 (₹50,000/day limit)</p>
            </a>
            <a href="#/digital?tab=positive-pay" class="card card-hover" style="padding:14px;">
              <strong style="color:var(--navy-900);">Positive Pay System</strong>
              <p style="font-size:0.82rem; margin-top:4px;">Protect high-value cheques against alteration fraud</p>
            </a>
            <a href="#/digital?tab=payments" class="card card-hover" style="padding:14px;">
              <strong style="color:var(--navy-900);">NEFT / RTGS / UPI</strong>
              <p style="font-size:0.82rem; margin-top:4px;">Complete IFSC, channel desks &amp; CTS clearing info</p>
            </a>
            <a href="#/digital?tab=demat" class="card card-hover" style="padding:14px;">
              <strong style="color:var(--navy-900);">CDSL D-MAT &amp; Franking</strong>
              <p style="font-size:0.82rem; margin-top:4px;">₹0 account opening, ₹200 AMC, BSDA ≤ ₹4L free</p>
            </a>
          </div>
          <div class="mt-3" style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="#/digital" class="btn btn-primary">Explore Digital Hub</a>
            <a href="#/digital?tab=pan-aadhaar" class="btn btn-outline">PAN–Aadhaar Check (Sec 139AA)</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Notices & Investor Advisories -->
    <section class="section section-alt">
      <div class="container grid-2">
        <div class="card">
          <div class="section-eyebrow">Regulatory &amp; Compliance</div>
          <h3>Attention Investors (CDSL / SEBI / IPO)</h3>
          <ul class="card-feature-list">
            ${investorAdvisories.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
          <div class="mt-3" style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="https://scores.sebi.gov.in" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">SEBI SCORES ↗</a>
            <a href="https://smartodr.in/login" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">SmartODR ↗</a>
            <a href="#/digital?tab=demat" class="btn btn-outline btn-sm">DP Tariff &amp; Officials</a>
          </div>
        </div>

        <div class="card">
          <div class="section-eyebrow">Live Notices &amp; Opportunities</div>
          <h3>Latest Updates &amp; Public Disclosures</h3>
          <div style="display:flex; flex-direction:column; gap:11px; margin-top:12px;">
            <div style="padding:10px 12px; background:var(--amber-50); border:1px solid #fde68a; border-radius:8px;">
              <strong>Empanelment of Valuers</strong> <span class="pill pill-amber">Due 31 Dec 2026</span>
              <div style="font-size:0.82rem; color:#78350f; margin-top:3px;">Inviting applications for approved bank valuers.</div>
            </div>
            <div style="padding:10px 12px; background:var(--navy-50); border:1px solid var(--border); border-radius:8px;">
              <strong>Specialist Recruitment Drive</strong> <span class="pill pill-navy">14 Posts / 9 Roles</span>
              <div style="font-size:0.82rem; color:var(--ink-secondary); margin-top:3px;">Law Officer, CA, MBA, CISO, DBA, Cloud, Cybersecurity &amp; more.</div>
            </div>
            <div style="padding:10px 12px; background:var(--emerald-50); border:1px solid #a7f3d0; border-radius:8px;">
              <strong>Unclaimed Deposits (DEAF Scheme, 2014)</strong>
              <div style="font-size:0.82rem; color:#064e3b; margin-top:3px;">View 5-step claim process and official inactive account lists.</div>
            </div>
          </div>
          <div class="mt-3" style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="#/notices" class="btn btn-primary btn-sm">All Notices &amp; Tenders</a>
            <a href="#/careers" class="btn btn-outline btn-sm">View Careers</a>
            <a href="#/downloads" class="btn btn-outline btn-sm">Annual Reports</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom CTA -->
    <section class="section">
      <div class="container">
        <div class="card" style="background:linear-gradient(125deg, var(--navy-900) 0%, var(--navy-800) 100%); color:#fff; padding:34px; display:flex; align-items:center; justify-content:space-between; gap:24px; flex-wrap:wrap; border:none;">
          <div style="max-width:620px;">
            <div class="section-eyebrow" style="color:var(--gold-300);">Ready to Bank With Us?</div>
            <h2 style="margin:0 0 8px; color:#fff; font-size:1.75rem;">Open Your Account Securely in Minutes</h2>
            <p style="color:rgba(255,255,255,0.82); margin:0;">Complete our guided 6-step online KYC application with real-time PAN &amp; Aadhaar validation, nominee setup, document upload, and instant printable receipt.</p>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <a href="#/open-account" class="btn btn-gold btn-lg">Open Account Now →</a>
            <a href="#/open-account?tab=track" class="btn btn-ghost-light btn-lg">Track Application</a>
          </div>
        </div>
      </div>
    </section>
  `;

  // Announcement ticker wiring
  const tagEl = container.querySelector("#ticker-tag");
  const textEl = container.querySelector("#ticker-text");
  const updateTicker = (delta) => {
    tickerIdx = (tickerIdx + delta + announcements.length) % announcements.length;
    const item = announcements[tickerIdx];
    tagEl.textContent = item.tag;
    textEl.innerHTML = `<strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.text)}`;
  };
  container.querySelector("#ticker-prev").addEventListener("click", () => updateTicker(-1));
  container.querySelector("#ticker-next").addEventListener("click", () => updateTicker(1));
  const timer = setInterval(() => {
    if (!document.body.contains(tagEl)) { clearInterval(timer); return; }
    updateTicker(1);
  }, 6500);
}
