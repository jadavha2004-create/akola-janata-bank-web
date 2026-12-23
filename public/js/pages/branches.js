import { copyToClipboard, escapeHtml, renderPageHero } from "../utils.js";

export function renderBranches(data, container) {
  const { branches, identity, history } = data;
  const ho = identity.headOffice;
  const states = [...new Set(branches.map((b) => b.state))];

  container.innerHTML = `
    ${renderPageHero("Branches & Directory", "37 Branches Across Maharashtra & Madhya Pradesh", "Head Office, 37 fully computerized branches, 4 extension counters, direct phones, faxes, mobiles, and branch emails.")}

    <section class="section">
      <div class="container">
        <div class="card mb-4" style="border-left:4px solid var(--gold-500); background:linear-gradient(120deg, #fff 0%, var(--gold-50) 100%);">
          <div style="display:flex; justify-content:space-between; gap:18px; flex-wrap:wrap; align-items:flex-start;">
            <div>
              <span class="pill pill-gold mb-1">Head Office · IFSC: ${escapeHtml(identity.ifscMain)}</span>
              <h3 style="margin:4px 0;">“${escapeHtml(ho.building)}” — ${escapeHtml(ho.city)}, ${escapeHtml(ho.state)}</h3>
              <p>${escapeHtml(ho.street)}, ${escapeHtml(ho.city)} – ${escapeHtml(ho.pincode)}</p>
              <p class="mt-1 tabular" style="font-size:0.86rem;">
                <strong>STD ${escapeHtml(ho.std)}:</strong> ${escapeHtml(ho.phones.join(" / "))} · <strong>Fax:</strong> ${escapeHtml(ho.faxes.join(" / "))}
              </p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a href="tel:18002333400" class="btn btn-primary btn-sm">Toll-Free: 1800-233-3400</a>
              <button type="button" class="btn btn-outline btn-sm" data-copy="${escapeHtml(identity.ifscMain)}" data-label="IFSC">Copy IFSC</button>
              <button type="button" class="btn btn-outline btn-sm" data-copy="${escapeHtml(ho.email)}" data-label="Email">Copy Email</button>
            </div>
          </div>
        </div>

        <div class="filter-bar">
          <input type="search" id="br-search" class="grow" placeholder="Search by branch, city, district, pincode, phone or email…">
          <select id="br-state" aria-label="Filter by state">
            <option value="">All States (2)</option>
            ${states.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("")}
          </select>
          <select id="br-district" aria-label="Filter by district">
            <option value="">All Districts (14)</option>
          </select>
          <span class="pill pill-navy" id="br-count">${branches.length} branches</span>
        </div>

        <div class="grid-3" id="br-grid"></div>

        <div class="card mt-5">
          <h3>4 Extension Counters</h3>
          <div class="grid-2 mt-3" style="gap:12px;">
            ${history.extensionCounters.map((c) => `
              <div style="padding:12px 14px; background:var(--navy-50); border:1px solid var(--border); border-radius:8px;">
                <strong style="color:var(--navy-900);">${escapeHtml(c.name)}</strong>
                <div style="font-size:0.82rem; color:var(--ink-muted);">Attached to: ${escapeHtml(c.attachedTo)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </section>
  `;

  const stateSel = container.querySelector("#br-state");
  const distSel = container.querySelector("#br-district");
  const searchEl = container.querySelector("#br-search");
  const grid = container.querySelector("#br-grid");
  const countEl = container.querySelector("#br-count");

  const populateDistricts = () => {
    const st = stateSel.value;
    const dists = [...new Set(branches.filter((b) => !st || b.state === st).map((b) => b.district))].sort();
    const prev = distSel.value;
    distSel.innerHTML = `<option value="">All Districts (${dists.length})</option>` +
      dists.map((d) => `<option value="${escapeHtml(d)}" ${d === prev ? "selected" : ""}>${escapeHtml(d)}</option>`).join("");
  };

  const renderGrid = () => {
    const q = searchEl.value.trim().toLowerCase();
    const st = stateSel.value;
    const dt = distSel.value;
    const list = branches.filter((b) => {
      if (st && b.state !== st) return false;
      if (dt && b.district !== dt) return false;
      if (q && !`${b.name} ${b.district} ${b.state} ${b.address} ${b.pincode} ${b.phone} ${b.mobile} ${b.email}`.toLowerCase().includes(q)) return false;
      return true;
    });
    countEl.textContent = `${list.length} ${list.length === 1 ? "branch" : "branches"}`;
    grid.innerHTML = list.map((b) => `
      <article class="card card-hover" style="display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <div style="font-size:0.72rem; font-weight:700; text-transform:uppercase; color:var(--gold-600);">
              #${b.id} · ${escapeHtml(b.district)}, ${escapeHtml(b.state === "Maharashtra" ? "MH" : "MP")}
            </div>
            <h3 style="margin:2px 0 0;">${escapeHtml(b.name)}</h3>
          </div>
          <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-end;">
            ${b.isHeadOffice ? `<span class="pill pill-gold">HO</span>` : ""}
            ${b.isMetroCts ? `<span class="pill pill-blue">Metro CTS</span>` : ""}
          </div>
        </div>
        <p style="font-size:0.84rem;">${escapeHtml(b.address)}</p>
        <div style="font-size:0.82rem; color:var(--ink-secondary); flex:1;">
          <div class="tabular"><strong>Phone:</strong> ${escapeHtml(b.phone)}${b.fax ? ` · Fax: ${escapeHtml(b.fax)}` : ""}</div>
          <div class="tabular"><strong>Mobile:</strong> ${escapeHtml(b.mobile)}${b.mobileAlt ? ` <span class="text-muted">(Alt: ${escapeHtml(b.mobileAlt)})</span>` : ""}</div>
          <div style="word-break:break-all;"><strong>Email:</strong> ${escapeHtml(b.email)}</div>
          ${b.ifsc ? `<div class="tabular"><strong>IFSC:</strong> <code>${escapeHtml(b.ifsc)}</code></div>` : ""}
        </div>
        <div style="display:flex; gap:8px; padding-top:8px; border-top:1px solid var(--border); flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" data-copy="${escapeHtml(b.email)}" data-label="Branch Email">Copy Email</button>
          <a href="#/open-account?branchId=${b.id}" class="btn btn-primary btn-sm">Open A/C Here</a>
        </div>
      </article>
    `).join("") || `<div class="card" style="grid-column:1/-1; text-align:center;">No branches match your search criteria.</div>`;
  };

  populateDistricts();
  renderGrid();

  stateSel.addEventListener("change", () => { populateDistricts(); renderGrid(); });
  distSel.addEventListener("change", renderGrid);
  searchEl.addEventListener("input", renderGrid);
  container.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (btn) copyToClipboard(btn.dataset.copy, btn.dataset.label || "Copied");
  });
}
