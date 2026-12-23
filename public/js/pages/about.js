import { escapeHtml, icon, renderPageHero } from "../utils.js";

export function renderAbout(data, container) {
  const { history, identity } = data;
  container.innerHTML = `
    ${renderPageHero("About Us", "Our Heritage Since 1969", `${identity.name} — ${identity.tagline}`)}

    <section class="section">
      <div class="container grid-2" style="align-items:start;">
        <div>
          <div class="section-eyebrow">Institutional Profile</div>
          <h2 style="margin:0 0 12px; color:var(--navy-900);">Over Five Decades of Unbroken Trust &amp; Profitability</h2>
          <p style="color:var(--ink-secondary); line-height:1.7;">${escapeHtml(history.summary)}</p>

          <div class="grid-2 mt-4" style="gap:14px;">
            ${history.founders.map((f) => `
              <div class="card" style="padding:16px; border-left:4px solid var(--gold-500);">
                <div style="font-size:0.74rem; font-weight:700; color:var(--gold-600); text-transform:uppercase;">${escapeHtml(f.role)}</div>
                <div style="font-weight:700; color:var(--navy-900); margin-top:4px;">${escapeHtml(f.name)}</div>
              </div>
            `).join("")}
          </div>

          <div class="alert-box alert-success mt-4">
            <strong>Recognition &amp; Award:</strong> ${escapeHtml(history.awards[0])}
          </div>

          <div class="card mt-4">
            <h3>Owned Premises &amp; Real Estate Strength</h3>
            <ul class="card-feature-list">
              ${history.ownedPremises.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div>
          <div class="card">
            <div class="section-eyebrow">Key Milestones</div>
            <h3>Journey From 1969 to Today</h3>
            <ul class="timeline mt-3">
              ${history.milestones.map((m) => `
                <li>
                  <div class="timeline-year">${escapeHtml(m.year)}</div>
                  <div class="timeline-title">${escapeHtml(m.title)}</div>
                  <div class="timeline-desc">${escapeHtml(m.detail)}</div>
                </li>
              `).join("")}
            </ul>
          </div>

          <div class="card mt-4">
            <h3>Regulatory &amp; Jurisdiction Details</h3>
            <dl class="review-dl mt-2">
              <div><dt>Established</dt><dd>${escapeHtml(identity.established)} (${escapeHtml(identity.establishedOccasion)})</dd></div>
              <div><dt>Multi-State Reg. No.</dt><dd class="tabular">${escapeHtml(identity.multistateRegNo)} (${escapeHtml(identity.multistateRegDate)})</dd></div>
              <div><dt>RBI Scheduled Status</dt><dd>Second Schedule w.e.f. ${escapeHtml(identity.scheduledStatusDate)}</dd></div>
              <div><dt>Demat (CDSL) DP</dt><dd>${escapeHtml(identity.dematDpId)} · ${escapeHtml(identity.dematPermanentRegNo)}</dd></div>
              <div style="grid-column:1/-1;"><dt>Area of Operation / Jurisdiction</dt><dd>${escapeHtml(identity.jurisdiction)}</dd></div>
            </dl>
          </div>
        </div>
      </div>

      <div class="container mt-5">
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <div class="section-eyebrow">Network Footprint</div>
              <h3 style="margin:0;">4 Extension Counters</h3>
              <p class="mt-1">${escapeHtml(history.expansionNote)}</p>
            </div>
            <a href="#/branches" class="btn btn-primary btn-sm">View All 37 Branches →</a>
          </div>
          <div class="grid-2 mt-3" style="gap:12px;">
            ${history.extensionCounters.map((c) => `
              <div style="padding:12px 14px; background:var(--navy-50); border:1px solid var(--border); border-radius:8px;">
                <strong style="color:var(--navy-900);">${escapeHtml(c.name)}</strong>
                <div style="font-size:0.82rem; color:var(--ink-muted); margin-top:2px;">Attached to: ${escapeHtml(c.attachedTo)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderFinancials(data, container) {
  const { financials, downloads } = data;
  const maxBar = 2071.82;
  const barItems = [
    { label: "Working Capital", val: 2071.82, color: "#0371F0" },
    { label: "Deposits", val: 1706.60, color: "#008FD5" },
    { label: "Loans & Advances", val: 959.82, color: "#F2C200" },
    { label: "Investments", val: 860.46, color: "#00479E" },
    { label: "Reserve & Other Funds", val: 276.82, color: "#3B82F6" },
    { label: "Share Capital", val: 40.87, color: "#E5A900" },
    { label: "Net Profit", val: 18.71, color: "#0F766E" }
  ];

  container.innerHTML = `
    ${renderPageHero("Financial Strength", `Financial Highlights — As on ${financials.asOn}`, "Audited balance sheet snapshot demonstrating stability, strong liquidity, and 56+ years of unbroken profitability.")}

    <section class="section">
      <div class="container">
        <div class="grid-3">
          ${financials.metrics.map((m) => `
            <div class="card">
              <div style="font-size:0.78rem; font-weight:700; text-transform:uppercase; color:var(--ink-muted);">${escapeHtml(m.label)}</div>
              <div class="stat-value mt-1">${escapeHtml(m.display)}</div>
              <div class="stat-note mt-1">${escapeHtml(m.note)}</div>
            </div>
          `).join("")}
        </div>

        <div class="grid-2 mt-4" style="align-items:start;">
          <div class="card">
            <div class="section-eyebrow">Visual Balance Sheet</div>
            <h3>Key Pillars (₹ in Crore)</h3>
            <div style="display:flex; flex-direction:column; gap:14px; margin-top:16px;">
              ${barItems.map((item) => {
                const pct = Math.max(2, (item.val / maxBar) * 100);
                return `
                  <div>
                    <div style="display:flex; justify-content:space-between; font-size:0.86rem; margin-bottom:5px;">
                      <strong>${escapeHtml(item.label)}</strong>
                      <span class="tabular" style="font-weight:700; color:var(--navy-900);">₹${item.val.toLocaleString("en-IN", { minimumFractionDigits: 2 })} Cr</span>
                    </div>
                    <div style="background:var(--bg); border-radius:999px; height:12px; overflow:hidden;">
                      <div style="width:${pct.toFixed(1)}%; height:100%; background:${item.color}; border-radius:999px;"></div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div class="card">
            <div class="section-eyebrow">Then vs Now</div>
            <h3>56-Year Growth Trajectory</h3>
            <div class="table-wrap mt-3">
              <table class="data-table" style="min-width:100%;">
                <thead><tr><th>Parameter</th><th>Early Days</th><th>Current Position</th></tr></thead>
                <tbody>
                  ${financials.growthComparison.map((g) => `
                    <tr>
                      <td><strong>${escapeHtml(g.label)}</strong></td>
                      <td>${escapeHtml(g.initial)}</td>
                      <td class="rate-senior">${escapeHtml(g.current)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            <div class="alert-box alert-info mt-3">${escapeHtml(financials.note)}</div>
          </div>
        </div>

        <div class="card mt-4">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <div>
              <h3 style="margin:0;">Audited Annual Reports Archive (2018–2026)</h3>
              <p class="mt-1">Access official published Annual Reports (Ahwal) directly from the bank archive.</p>
            </div>
            <span class="pill pill-navy">${icon("fileText")} 8 Reports Available</span>
          </div>
          <div class="grid-4 mt-3">
            ${downloads.annualReports.map((r) => `
              <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="card card-hover" style="padding:14px; text-align:center;">
                <div style="font-weight:800; color:var(--navy-900);">FY ${escapeHtml(r.year)}</div>
                <div style="font-size:0.76rem; color:var(--ink-muted); margin-top:4px;">Download PDF (${escapeHtml(r.sizeNote)}) ↗</div>
              </a>
            `).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderLeadership(data, container) {
  const { board, branchChairmen } = data.leadership;

  container.innerHTML = `
    ${renderPageHero("Governance", "Board of Directors & Branch Chairmen", "Stewardship guiding a member-owned Multistate Scheduled Co-operative Bank with 69,678 shareholders.")}

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="section-eyebrow">Board of Directors &amp; Management</div>
            <h2>${board.length} Board Members &amp; Executive Leadership</h2>
          </div>
        </div>
        <div class="grid-3">
          ${board.map((m) => {
            const pillClass = m.category === "Office Bearer" ? "pill-gold" : m.category === "Executive" ? "pill-emerald" : "pill-navy";
            const initials = m.name.replace(/^(Shri|Smt\.|Sau\.?|Dr\.|Adv\.|C\.A\.|CA|MLC)\s+/gi, "").trim().split(/\s+/).slice(0, 2).map((p) => p[0] || "").join("").toUpperCase();
            return `
              <div class="card card-hover" style="display:flex; gap:14px; align-items:center;">
                <div style="width:48px; height:48px; border-radius:50%; background:var(--navy-900); color:var(--gold-300); font-weight:800; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                  ${escapeHtml(initials || "AJ")}
                </div>
                <div>
                  <span class="pill ${pillClass}" style="margin-bottom:4px;">${escapeHtml(m.role)}</span>
                  <div style="font-weight:700; color:var(--navy-900); font-size:0.95rem;">${escapeHtml(m.name)}</div>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="section-head mt-5">
          <div>
            <div class="section-eyebrow">Branch Committees</div>
            <h2>Chairmen of Branches (${branchChairmen.length} Listed)</h2>
          </div>
        </div>
        <div class="filter-bar">
          <input type="search" id="chair-search" class="grow" placeholder="Search by branch name or chairman name…">
          <span class="pill pill-navy" id="chair-count">${branchChairmen.length} branches</span>
        </div>
        <div class="table-wrap">
          <table class="data-table" style="min-width:100%;">
            <thead><tr><th>#</th><th>Branch</th><th>Branch Chairman</th></tr></thead>
            <tbody id="chair-tbody"></tbody>
          </table>
        </div>
        <p class="form-hint mt-2">Note: Mumbai branch chairman is not published in the legacy directory.</p>
      </div>
    </section>
  `;

  const tbody = container.querySelector("#chair-tbody");
  const countEl = container.querySelector("#chair-count");
  const renderRows = (q = "") => {
    const query = q.trim().toLowerCase();
    const list = branchChairmen.filter((c) => !query || `${c.branch} ${c.chairman}`.toLowerCase().includes(query));
    countEl.textContent = `${list.length} branches`;
    tbody.innerHTML = list.map((c, i) => `
      <tr>
        <td class="tabular">${i + 1}</td>
        <td><strong>${escapeHtml(c.branch)}</strong></td>
        <td>${escapeHtml(c.chairman)}</td>
      </tr>
    `).join("") || `<tr><td colspan="3" class="text-center text-muted">No matching branch chairman found.</td></tr>`;
  };
  renderRows();
  container.querySelector("#chair-search").addEventListener("input", (e) => renderRows(e.target.value));
}
