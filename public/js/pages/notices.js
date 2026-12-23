import { escapeHtml, icon, renderPageHero } from "../utils.js";

export function renderCareers(data, container) {
  const { careers } = data;
  container.innerHTML = `
    ${renderPageHero("Careers", "Build Your Banking Career With Us", `${careers.totalPosts} specialist positions across ${careers.positions.length} roles · General resumes: ${careers.generalEmail}`)}
    <section class="section">
      <div class="container">
        <div class="alert-box alert-info mb-4">
          <strong>Current Recruitment Drive:</strong> Total <strong>${careers.totalPosts} posts</strong>. Application mode: ${escapeHtml(careers.applicationMode)} (listed deadline: <strong>${escapeHtml(careers.activeDeadline)}</strong>).
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>#</th><th>Position</th><th>Department</th><th class="text-center">Posts</th></tr></thead>
            <tbody>
              ${careers.positions.map((p, i) => `
                <tr>
                  <td class="tabular">${i + 1}</td>
                  <td><strong>${escapeHtml(p.title)}</strong></td>
                  <td>${escapeHtml(p.department)}</td>
                  <td class="text-center"><span class="pill pill-navy tabular">${p.posts}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div class="grid-2 mt-4">
          <div class="card">
            <h3>Official Recruitment Downloads</h3>
            <div style="display:flex; flex-direction:column; gap:10px; margin-top:12px;">
              ${careers.downloads.map((d) => `
                <a href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="justify-content:space-between;">
                  <span>${escapeHtml(d.label)}</span><span>↗</span>
                </a>
              `).join("")}
            </div>
          </div>
          <div class="card">
            <h3>General Talent Pool</h3>
            <p>Want to submit your profile for future branch or head office openings? Send your updated resume directly to the HR desk:</p>
            <p class="mt-3" style="font-size:1.05rem;"><strong><a href="mailto:${escapeHtml(careers.generalEmail)}">${escapeHtml(careers.generalEmail)}</a></strong></p>
            <p class="form-hint mt-2">Note: Legacy website split this across duplicate URLs (<code>career.php</code> and <code>careers.php</code>) — both are now unified here.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderNotices(data, container) {
  const { empanelment, premisesTender, publicNotices, unclaimedDeposits } = data.tendersAndNotices;
  container.innerHTML = `
    ${renderPageHero("Notices & Tenders", "Public Notices, Tenders, Valuers & Unclaimed Deposits", "Statutory disclosures, SARFAESI updates, Re-KYC advisories, procurement tenders, and RBI DEAF Scheme claim guidance.")}
    <section class="section">
      <div class="container">
        <div class="grid-2">
          <div class="card" style="border-top:4px solid var(--gold-500);">
            <span class="pill pill-amber mb-2">Due ${escapeHtml(empanelment.dueDate)}</span>
            <h3>${escapeHtml(empanelment.title)}</h3>
            <p>${escapeHtml(empanelment.summary)}</p>
            <div class="mt-3"><a href="${escapeHtml(empanelment.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Download Notice PDF ↗</a></div>
          </div>
          <div class="card" style="border-top:4px solid var(--navy-800);">
            <span class="pill pill-navy mb-2">Due ${escapeHtml(premisesTender.dueDate)}</span>
            <h3>${escapeHtml(premisesTender.title)}</h3>
            <p>Signed by ${escapeHtml(premisesTender.signedBy)}. Requirements:</p>
            <ul class="card-feature-list">
              ${premisesTender.locations.map((l) => `<li><strong>${escapeHtml(l.area)}:</strong> ${escapeHtml(l.requirement)}</li>`).join("")}
            </ul>
            <p class="form-hint mt-2">Contacts: ${premisesTender.contacts.map((c) => escapeHtml(c)).join(" · ")}</p>
            <div class="mt-3"><a href="${escapeHtml(premisesTender.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Download Tender PDF ↗</a></div>
          </div>
        </div>

        <h2 class="mt-5 mb-3" style="color:var(--navy-900);">Statutory &amp; Customer Notices</h2>
        <div class="grid-3">
          ${publicNotices.map((n) => `
            <article class="card card-hover" style="display:flex; flex-direction:column;">
              <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:8px;">
                <span class="pill pill-navy">${escapeHtml(n.language)}</span>
                <span class="pill pill-gold">${escapeHtml(n.dateNote)}</span>
              </div>
              <h3>${escapeHtml(n.title)}</h3>
              <p style="flex:1;">${escapeHtml(n.summary)}</p>
              <div class="mt-3"><a href="${escapeHtml(n.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View Official PDF ↗</a></div>
            </article>
          `).join("")}
        </div>

        <div class="card mt-5" style="border-left:4px solid var(--emerald-700);">
          <div class="section-eyebrow">RBI Compliance</div>
          <h3>Unclaimed Deposits &amp; Inoperative Accounts (${escapeHtml(unclaimedDeposits.scheme)})</h3>
          <p class="mb-3">Applies to ${escapeHtml(unclaimedDeposits.threshold)}. How to claim or reactivate your account at your home branch:</p>
          <ol style="padding-left:20px; color:var(--ink-secondary); line-height:1.8; margin:0 0 18px;">
            ${unclaimedDeposits.claimSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ol>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="${escapeHtml(unclaimedDeposits.unclaimedListUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Unclaimed Deposits List (30.09.2026) ↗</a>
            <a href="${escapeHtml(unclaimedDeposits.inoperativeListUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Inoperative Accounts List (30.11.2026) ↗</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderDownloads(data, container) {
  const { formsAndPolicies, annualReports } = data.downloads;
  const cats = [...new Set(formsAndPolicies.map((f) => f.category))];

  container.innerHTML = `
    ${renderPageHero("Downloads Hub", "Forms, Policies, Guides & Annual Reports", "Direct access to all official Akola Janata Bank application forms, regulatory policies, Demat documents, and audited Annual Reports.")}
    <section class="section">
      <div class="container">
        <h2 class="mt-0 mb-3" style="color:var(--navy-900);">Audited Annual Reports (Ahwal)</h2>
        <div class="grid-4 mb-5">
          ${annualReports.map((r) => `
            <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="card card-hover" style="text-align:center;">
              <span class="icon-tile gold" style="margin:0 auto 10px;">${icon("fileText")}</span>
              <div style="font-weight:800; color:var(--navy-900);">FY ${escapeHtml(r.year)}</div>
              <div style="font-size:0.78rem; color:var(--ink-muted); margin-top:4px;">PDF (${escapeHtml(r.sizeNote)}) ↗</div>
            </a>
          `).join("")}
        </div>

        <h2 class="mb-3" style="color:var(--navy-900);">Forms, Policies &amp; Compliance Documents</h2>
        <div class="filter-bar">
          <input type="search" id="dl-search" class="grow" placeholder="Search forms, policies, guides…">
          <select id="dl-cat" aria-label="Filter by category">
            <option value="">All Categories (${cats.length})</option>
            ${cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}
          </select>
        </div>
        <div class="grid-2" id="dl-grid"></div>
      </div>
    </section>
  `;

  const grid = container.querySelector("#dl-grid");
  const searchEl = container.querySelector("#dl-search");
  const catEl = container.querySelector("#dl-cat");

  const draw = () => {
    const q = searchEl.value.trim().toLowerCase();
    const c = catEl.value;
    const list = formsAndPolicies.filter((f) => (!c || f.category === c) && (!q || `${f.title} ${f.category}`.toLowerCase().includes(q)));
    grid.innerHTML = list.map((f) => `
      <a href="${escapeHtml(f.url)}" target="_blank" rel="noopener noreferrer" class="card card-hover" style="display:flex; justify-content:space-between; align-items:center; gap:12px; padding:16px;">
        <div>
          <span class="pill pill-navy mb-1">${escapeHtml(f.category)}</span>
          <div style="font-weight:700; color:var(--navy-900);">${escapeHtml(f.title)}</div>
        </div>
        <span style="font-weight:800; color:var(--gold-600); flex-shrink:0;">PDF ↗</span>
      </a>
    `).join("") || `<div class="card" style="grid-column:1/-1; text-align:center;">No documents found.</div>`;
  };
  draw();
  searchEl.addEventListener("input", draw);
  catEl.addEventListener("change", draw);
}

export function renderPrivacy(data, container) {
  const { privacyPolicy } = data;
  container.innerHTML = `
    ${renderPageHero("Privacy Policy", "Customer Privacy & Data Protection", "How Akola Janata Bank safeguards your personal, KYC, and digital banking information.")}
    <section class="section">
      <div class="container">
        <div class="card" style="max-width:860px; margin:0 auto;">
          <p style="font-size:1.02rem; line-height:1.7; color:var(--ink-secondary);">${escapeHtml(privacyPolicy.summary)}</p>
          <ul class="card-feature-list mt-3">
            ${privacyPolicy.points.map((p) => `<li style="padding-top:8px; padding-bottom:8px;">${escapeHtml(p)}</li>`).join("")}
          </ul>
          <div class="alert-box alert-info mt-4">
            <strong>Security Protections in This Portal:</strong> Content Security Policy (CSP), CSRF token verification bound to <code>HttpOnly; SameSite=Strict</code> cookies, sliding-window rate limiting, AES-256-GCM encryption for PAN &amp; Aadhaar, magic-byte file verification for KYC uploads, and strict XSS-safe output escaping.
          </div>
        </div>
      </div>
    </section>
  `;
}
