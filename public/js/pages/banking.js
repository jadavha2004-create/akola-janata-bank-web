import { computeEmi, computeFdMaturity, escapeHtml, formatINR, renderDonutSvg, renderPageHero } from "../utils.js";

export function renderDeposits(data, container) {
  const { deposits } = data;
  container.innerHTML = `
    ${renderPageHero("Deposits & Interest Rates", "Deposit Schemes & Term Deposit Rates", `Term deposit rates effective ${deposits.effectiveDate} · Savings rate effective ${deposits.savingsEffectiveDate} · DICGC insured up to ₹5,00,000.`)}

    <section class="section">
      <div class="container">
        <div class="grid-3">
          ${deposits.products.map((p) => `
            <article class="card card-hover" style="display:flex; flex-direction:column;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <h3>${escapeHtml(p.name)}</h3>
                <span class="pill pill-emerald tabular">${escapeHtml(p.rate)}</span>
              </div>
              <p class="mt-1" style="font-size:0.84rem;">${escapeHtml(p.minBalanceNote)}</p>
              <ul class="card-feature-list" style="flex:1;">
                ${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
              </ul>
              <div class="mt-3">
                <a href="#/open-account" class="btn btn-primary btn-sm btn-block">Open This Account</a>
              </div>
            </article>
          `).join("")}
        </div>

        <div class="section-head mt-5">
          <div>
            <div class="section-eyebrow">Official Rate Matrix</div>
            <h2>Interest Rates on Deposits (w.e.f. ${escapeHtml(deposits.effectiveDate)})</h2>
            <p>All rates are expressed in % per annum. Senior citizens receive an additional 0.50% p.a. on term deposits.</p>
          </div>
          <a href="#/calculators?tab=fd" class="btn btn-gold">Open FD Calculator →</a>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Scheme Category</th>
                <th>Tenure / Deposit Type</th>
                <th class="text-right">General / Trust / Bulk (₹1 Cr+)</th>
                <th class="text-right">Senior Citizen</th>
              </tr>
            </thead>
            <tbody>
              ${deposits.rates.map((r) => `
                <tr>
                  <td><span class="pill pill-navy">${escapeHtml(r.category)}</span></td>
                  <td><strong>${escapeHtml(r.tenure)}</strong></td>
                  <td class="text-right rate-strong">${escapeHtml(r.displayGeneral)}</td>
                  <td class="text-right rate-senior">${escapeHtml(r.displaySenior)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="card mt-4" style="background:var(--gold-50); border-color:#e8d39f;">
          <h3>Staff, Ex-Staff &amp; Bulk Deposit Notes</h3>
          <ul class="card-feature-list">
            ${deposits.staffBenefitNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
          </ul>
          <p class="form-hint mt-2">Note: Recurring Deposit (RD) interest rates are not separately tabulated on the bank's legacy webpage; confirm the current prevailing RD slab at your home branch.</p>
        </div>
      </div>
    </section>
  `;
}

export function renderLoans(data, container, params) {
  const { loans } = data;
  const groups = [...new Set(loans.items.map((i) => i.group))];
  const initialGroup = params.get("group") || "";

  container.innerHTML = `
    ${renderPageHero("Loans & Advances", "Complete Loan Interest Rate Matrix", `All 23 loan categories effective ${loans.effectiveDate} (Monthly) · CIBIL applicability effective ${loans.cibilEffectiveDate}.`)}

    <section class="section">
      <div class="container">
        <div class="alert-box alert-info mb-4">
          <strong>Accuracy Note:</strong> Unlike the outdated ticker on the legacy website ("9.5% Term / 12% LAP"), this table reflects the bank's official revised schedule effective <strong>${escapeHtml(loans.effectiveDate)}</strong> — Housing Fixed at <strong>8.50%</strong>, Car Loan at <strong>8.00%</strong>, SSI/Education at <strong>9.00%</strong>, and Doctors Term Loan from <strong>7.90%</strong>.
        </div>

        <div class="filter-bar">
          <input type="search" id="loan-search" class="grow" placeholder="Search loan type (e.g., Housing, Gold, Car, Doctors, Solar, SSI)…">
          <select id="loan-group" aria-label="Filter by loan group">
            <option value="">All Categories</option>
            ${groups.map((g) => `<option value="${escapeHtml(g)}" ${g === initialGroup ? "selected" : ""}>${escapeHtml(g)}</option>`).join("")}
          </select>
          <select id="loan-cibil" aria-label="Filter by CIBIL requirement">
            <option value="">CIBIL: All</option>
            <option value="yes">CIBIL Required</option>
            <option value="no">CIBIL Exempt</option>
          </select>
          <span class="pill pill-navy" id="loan-count">${loans.items.length} schemes</span>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Loan / Advance Scheme</th>
                ${loans.slabs.map((s) => `<th class="text-right">${escapeHtml(s)}</th>`).join("")}
                <th class="text-center">CIBIL</th>
              </tr>
            </thead>
            <tbody id="loan-tbody"></tbody>
          </table>
        </div>

        <div class="grid-2 mt-4">
          <div class="card" style="border-left:4px solid var(--red-700);">
            <h3>Penal Charges (w.e.f. ${escapeHtml(loans.penalCharges.effectiveDate)})</h3>
            <p><strong style="color:var(--red-700);">${escapeHtml(loans.penalCharges.rate)}</strong> — ${escapeHtml(loans.penalCharges.policy)}</p>
            <ul class="card-feature-list mt-2">
              ${loans.penalCharges.triggers.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
            </ul>
          </div>
          <div class="card" style="background:var(--navy-900); color:#fff;">
            <div class="section-eyebrow" style="color:var(--gold-300);">Plan Your Repayment</div>
            <h3 style="color:#fff;">Calculate Your Monthly EMI</h3>
            <p style="color:rgba(255,255,255,0.82);">Estimate monthly EMI, total interest, and total repayment instantly with our interactive calculator pre-loaded with official Akola Janata Bank rates.</p>
            <div class="mt-3" style="display:flex; gap:10px; flex-wrap:wrap;">
              <a href="#/calculators?tab=emi" class="btn btn-gold">Open EMI Calculator</a>
              <a href="#/branches" class="btn btn-ghost-light">Contact Nearest Branch</a>
            </div>
            <p class="mt-3" style="font-size:0.78rem; color:rgba(255,255,255,0.62);">Eligibility, maximum loan tenure, and processing fees are finalized by the branch credit committee.</p>
          </div>
        </div>
      </div>
    </section>
  `;

  const tbody = container.querySelector("#loan-tbody");
  const countEl = container.querySelector("#loan-count");
  const searchEl = container.querySelector("#loan-search");
  const groupEl = container.querySelector("#loan-group");
  const cibilEl = container.querySelector("#loan-cibil");

  const renderRows = () => {
    const q = searchEl.value.trim().toLowerCase();
    const grp = groupEl.value;
    const cib = cibilEl.value;
    const list = loans.items.filter((item) => {
      if (grp && item.group !== grp) return false;
      if (cib === "yes" && !item.cibil) return false;
      if (cib === "no" && item.cibil) return false;
      if (q && !`${item.id} ${item.name} ${item.group}`.toLowerCase().includes(q)) return false;
      return true;
    });
    countEl.textContent = `${list.length} schemes`;
    tbody.innerHTML = list.map((item) => `
      <tr>
        <td class="tabular"><strong>${escapeHtml(item.id)}</strong></td>
        <td>
          <div style="font-weight:700; color:var(--navy-900);">${escapeHtml(item.name)}</div>
          <div style="font-size:0.75rem; color:var(--ink-muted);">${escapeHtml(item.group)}</div>
        </td>
        ${item.rates.map((r) => `<td class="text-right rate-strong">${escapeHtml(r)}</td>`).join("")}
        <td class="text-center">${item.cibil ? `<span class="pill pill-amber">Yes</span>` : `<span class="pill pill-emerald">No</span>`}</td>
      </tr>
    `).join("") || `<tr><td colspan="9" class="text-center text-muted">No loan schemes match your filters.</td></tr>`;
  };

  renderRows();
  searchEl.addEventListener("input", renderRows);
  groupEl.addEventListener("change", renderRows);
  cibilEl.addEventListener("change", renderRows);
}

export function renderCharges(data, container) {
  const { charges } = data;
  const tabs = [
    { id: "lockers", label: "Safe Deposit Lockers" },
    { id: "remittance", label: "DD / PO / TT" },
    { id: "obc", label: "OBC & Collection" },
    { id: "cheques", label: "Cheque Return & Books" },
    { id: "demat", label: "D-MAT & BSDA" },
    { id: "misc", label: "Misc & Penal" }
  ];
  let active = "lockers";

  container.innerHTML = `
    ${renderPageHero("Service Charges", "Transparent Service Charges & Tariffs", "Complete schedule of locker rents, demand drafts, collections, cheque books, cheque returns, D-MAT, and penal charges.")}
    <section class="section">
      <div class="container">
        <div class="tabs" id="charges-tabs">
          ${tabs.map((t) => `<button type="button" class="tab-btn ${t.id === active ? "active" : ""}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`).join("")}
        </div>
        <div id="charges-panel"></div>
      </div>
    </section>
  `;

  const panel = container.querySelector("#charges-panel");
  const draw = () => {
    if (active === "lockers") {
      panel.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Locker Size</th><th class="text-right">Annual Base Rent</th><th class="text-right">GST (18%)</th><th class="text-right">Total Annual Charge</th></tr></thead>
            <tbody>
              ${charges.lockers.map((l) => `
                <tr>
                  <td><strong>${escapeHtml(l.size)}</strong></td>
                  <td class="text-right tabular">${formatINR(l.base)}</td>
                  <td class="text-right tabular">${formatINR(l.gst)}</td>
                  <td class="text-right rate-strong">${formatINR(l.total)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <p class="form-hint mt-2">Locker availability depends on individual branch capacity. Contact your preferred branch for allotment.</p>
      `;
    } else if (active === "remittance") {
      panel.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Service</th><th>Slab / Scope</th><th>By Transfer</th><th>By Cash</th></tr></thead>
            <tbody>
              ${charges.remittance.map((r) => `
                <tr><td><strong>${escapeHtml(r.service)}</strong></td><td>${escapeHtml(r.slab)}</td><td>${escapeHtml(r.transfer)}</td><td>${escapeHtml(r.cash)}</td></tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (active === "obc") {
      panel.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Instrument / Event</th><th>Amount Slab</th><th>Charges</th></tr></thead>
            <tbody>
              ${charges.obc.map((o) => `<tr><td><strong>${escapeHtml(o.item)}</strong></td><td>${escapeHtml(o.slab)}</td><td>${escapeHtml(o.charge)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (active === "cheques") {
      panel.innerHTML = `
        <h3 class="mt-0">Cheque Return Charges</h3>
        <div class="table-wrap mb-4">
          <table class="data-table">
            <thead><tr><th>Branch Scope</th><th>Return Type</th><th>Charge</th></tr></thead>
            <tbody>
              ${charges.chequeReturn.map((c) => `<tr><td><strong>${escapeHtml(c.scope)}</strong></td><td>${escapeHtml(c.type)}</td><td>${escapeHtml(c.charge)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <h3>Cheque Book Issue Charges</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Account Type</th><th>Condition</th><th>Metro MICR (MUM/NGP/IND/AUR/NSK)</th><th>All Other Branches</th></tr></thead>
            <tbody>
              ${charges.chequeBook.map((c) => `<tr><td><strong>${escapeHtml(c.account)}</strong></td><td>${escapeHtml(c.condition)}</td><td>${escapeHtml(c.metro)}</td><td>${escapeHtml(c.other)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (active === "demat") {
      panel.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>D-MAT / BSDA Tariff Item (CDSL DP-23100)</th><th>Charge (excl. GST, non-refundable)</th></tr></thead>
            <tbody>
              ${charges.demat.map((d) => `<tr><td><strong>${escapeHtml(d.item)}</strong></td><td>${escapeHtml(d.charge)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else {
      panel.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Service / Event</th><th>Charge</th></tr></thead>
            <tbody>
              ${charges.misc.map((m) => `<tr><td><strong>${escapeHtml(m.item)}</strong></td><td>${escapeHtml(m.charge)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  };

  draw();
  container.querySelectorAll("#charges-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      active = btn.dataset.tab;
      container.querySelectorAll("#charges-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      draw();
    });
  });
}

export function renderCalculators(data, container, params) {
  let active = params.get("tab") === "fd" ? "fd" : "emi";

  container.innerHTML = `
    ${renderPageHero("Calculators", "Interactive Loan EMI & Deposit Calculators", "Plan your home loan, car loan, or fixed deposit returns instantly using Akola Janata Bank's official interest slabs.")}
    <section class="section">
      <div class="container">
        <div class="tabs" id="calc-tabs">
          <button type="button" class="tab-btn ${active === "emi" ? "active" : ""}" data-tab="emi">Loan EMI Calculator</button>
          <button type="button" class="tab-btn ${active === "fd" ? "active" : ""}" data-tab="fd">Fixed Deposit Maturity Calculator</button>
        </div>

        <!-- EMI Panel -->
        <div id="panel-emi" ${active !== "emi" ? "hidden" : ""}>
          <div class="calc-layout">
            <div class="card">
              <h3 class="mt-0">Loan Parameters</h3>
              <div class="form-group mt-3">
                <label class="form-label" for="emi-preset">Quick Rate Preset</label>
                <select id="emi-preset" class="form-control">
                  <option value="8.50">Housing Loan — Fixed (8.50% p.a.)</option>
                  <option value="9.00">Housing Loan — Floating / SSI / Education (9.00% p.a.)</option>
                  <option value="8.00">Four-Wheeler Car Loan (8.00% p.a.)</option>
                  <option value="9.25">Gold &amp; Silver Fixed / EMI (9.25% p.a.)</option>
                  <option value="9.50">Saur Urja / Solar Loan (9.50% p.a.)</option>
                  <option value="10.50">Loan Against Property (10.50% p.a.)</option>
                  <option value="13.00">Two-Wheeler Loan (13.00% p.a.)</option>
                </select>
              </div>
              <div class="form-group mt-3">
                <label class="form-label" for="emi-amount">Loan Amount (₹): <span class="tabular" id="emi-amount-lbl">₹25,00,000</span></label>
                <input type="range" class="range-slider" id="emi-amount-range" min="50000" max="50000000" step="25000" value="2500000">
                <input type="number" class="form-control tabular mt-1" id="emi-amount" min="10000" max="500000000" value="2500000">
              </div>
              <div class="form-group mt-3">
                <label class="form-label" for="emi-rate">Annual Interest Rate (% p.a.)</label>
                <input type="range" class="range-slider" id="emi-rate-range" min="5" max="20" step="0.05" value="8.50">
                <input type="number" class="form-control tabular mt-1" id="emi-rate" min="1" max="30" step="0.05" value="8.50">
              </div>
              <div class="form-group mt-3">
                <label class="form-label" for="emi-years">Tenure (Years)</label>
                <input type="range" class="range-slider" id="emi-years-range" min="1" max="30" step="1" value="15">
                <input type="number" class="form-control tabular mt-1" id="emi-years" min="1" max="35" step="1" value="15">
              </div>
            </div>

            <div class="calc-result-card">
              <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--gold-300); font-weight:700;">Monthly EMI</div>
              <div class="calc-big-num" id="emi-out-monthly">₹0</div>
              <div class="donut-wrap" id="emi-donut"></div>
              <div style="display:flex; justify-content:center; gap:18px; font-size:0.78rem; margin-bottom:14px; color:rgba(255,255,255,0.8);">
                <span>● <span style="color:#60a5fa;">Principal</span></span>
                <span>● <span style="color:#e8c97a;">Total Interest</span></span>
              </div>
              <div class="calc-breakdown-row"><span>Principal Amount</span><strong class="tabular" id="emi-out-principal">₹0</strong></div>
              <div class="calc-breakdown-row"><span>Total Interest Payable</span><strong class="tabular" id="emi-out-interest">₹0</strong></div>
              <div class="calc-breakdown-row"><span>Total Payment (Principal + Interest)</span><strong class="tabular" id="emi-out-total">₹0</strong></div>
              <div class="calc-breakdown-row"><span>Total Monthly Installments</span><strong class="tabular" id="emi-out-months">0</strong></div>
              <p class="mt-3" style="font-size:0.75rem; color:rgba(255,255,255,0.62); margin-bottom:0;">Indicative estimate only. Final EMI depends on sanction terms at your home branch.</p>
            </div>
          </div>
        </div>

        <!-- FD Panel -->
        <div id="panel-fd" ${active !== "fd" ? "hidden" : ""}>
          <div class="calc-layout">
            <div class="card">
              <h3 class="mt-0">Fixed Deposit Parameters</h3>
              <div class="form-grid mt-3">
                <div class="form-group">
                  <label class="form-label" for="fd-principal">Deposit Amount (₹)</label>
                  <input type="number" id="fd-principal" class="form-control tabular" min="1000" max="500000000" value="500000">
                </div>
                <div class="form-group">
                  <label class="form-label" for="fd-category">Depositor Category</label>
                  <select id="fd-category" class="form-control">
                    <option value="general">General / Trust / Bulk (₹1 Cr+)</option>
                    <option value="senior">Senior Citizen (+0.50%)</option>
                    <option value="staff">Staff / Ex-Staff (+1.00%)</option>
                    <option value="senior_staff">Sr. Citizen Staff (+1.50%)</option>
                  </select>
                </div>
                <div class="form-group full">
                  <label class="form-label" for="fd-tenure">Tenure Slab (w.e.f. ${escapeHtml(data.deposits.effectiveDate)})</label>
                  <select id="fd-tenure" class="form-control">
                    <option value="30|3.50">1 Day to 45 Days (30 days · Gen 3.50% / Sr 4.00%)</option>
                    <option value="60|4.25">46 Days to 90 Days (60 days · Gen 4.25% / Sr 4.75%)</option>
                    <option value="120|4.50">91 Days to 180 Days (120 days · Gen 4.50% / Sr 5.00%)</option>
                    <option value="300|5.50">6 Months to 1 Year (300 days · Gen 5.50% / Sr 6.00%)</option>
                    <option value="540|6.50" selected>Above 1 Year to 2 Years (18 months · Gen 6.50% / Sr 7.00%)</option>
                    <option value="1095|6.60">Above 2 Years to 5 Years (3 years · Gen 6.60% / Sr 7.10%)</option>
                    <option value="1825|6.50">Saral Tax Saving FD (5 years · Gen 6.50% / Sr 7.00%)</option>
                    <option value="2190|6.75">Above 5 Years to 10 Years (6 years · Gen 6.75% / Sr 7.25%)</option>
                  </select>
                </div>
                <div class="form-group full">
                  <label class="form-label" for="fd-days">Exact Days (customize within slab)</label>
                  <input type="number" id="fd-days" class="form-control tabular" min="1" max="3650" value="540">
                </div>
              </div>
              <div class="mt-3">
                <a href="#/open-account" class="btn btn-primary">Open Fixed Deposit Online →</a>
              </div>
            </div>

            <div class="calc-result-card">
              <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--gold-300); font-weight:700;">Estimated Maturity Value</div>
              <div class="calc-big-num" id="fd-out-maturity">₹0</div>
              <div class="donut-wrap" id="fd-donut"></div>
              <div class="calc-breakdown-row"><span>Principal Deposited</span><strong class="tabular" id="fd-out-principal">₹0</strong></div>
              <div class="calc-breakdown-row"><span>Estimated Interest Earned</span><strong class="tabular" id="fd-out-interest">₹0</strong></div>
              <div class="calc-breakdown-row"><span>Applicable Rate</span><strong class="tabular" id="fd-out-rate">0%</strong></div>
              <div class="calc-breakdown-row"><span>Calculation Method</span><strong id="fd-out-method">—</strong></div>
              <p class="mt-3" style="font-size:0.75rem; color:rgba(255,255,255,0.62); margin-bottom:0;">Subject to TDS norms where applicable (submit Form 15G/15H with linked PAN–Aadhaar).</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Tab switch
  container.querySelectorAll("#calc-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      active = btn.dataset.tab;
      container.querySelectorAll("#calc-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      container.querySelector("#panel-emi").hidden = active !== "emi";
      container.querySelector("#panel-fd").hidden = active !== "fd";
    });
  });

  // EMI calculation wiring
  const emiAmt = container.querySelector("#emi-amount");
  const emiAmtR = container.querySelector("#emi-amount-range");
  const emiRate = container.querySelector("#emi-rate");
  const emiRateR = container.querySelector("#emi-rate-range");
  const emiYears = container.querySelector("#emi-years");
  const emiYearsR = container.querySelector("#emi-years-range");

  const updateEmi = () => {
    const p = Number(emiAmt.value || 0);
    const r = Number(emiRate.value || 0);
    const y = Number(emiYears.value || 1);
    const res = computeEmi(p, r, y);
    container.querySelector("#emi-amount-lbl").textContent = formatINR(p);
    container.querySelector("#emi-out-monthly").textContent = formatINR(res.emi);
    container.querySelector("#emi-out-principal").textContent = formatINR(p);
    container.querySelector("#emi-out-interest").textContent = formatINR(res.totalInterest);
    container.querySelector("#emi-out-total").textContent = formatINR(res.totalPayment);
    container.querySelector("#emi-out-months").textContent = `${res.months} months`;
    container.querySelector("#emi-donut").innerHTML = renderDonutSvg(res.totalInterest, p);
  };

  container.querySelector("#emi-preset").addEventListener("change", (e) => {
    emiRate.value = e.target.value;
    emiRateR.value = e.target.value;
    updateEmi();
  });
  [[emiAmt, emiAmtR], [emiRate, emiRateR], [emiYears, emiYearsR]].forEach(([num, rng]) => {
    num.addEventListener("input", () => { rng.value = num.value; updateEmi(); });
    rng.addEventListener("input", () => { num.value = rng.value; updateEmi(); });
  });
  updateEmi();

  // FD calculation wiring
  const fdP = container.querySelector("#fd-principal");
  const fdCat = container.querySelector("#fd-category");
  const fdTen = container.querySelector("#fd-tenure");
  const fdDays = container.querySelector("#fd-days");

  const updateFd = () => {
    const [, baseRateStr] = fdTen.value.split("|");
    let rate = Number(baseRateStr);
    if (fdCat.value === "senior") rate += 0.50;
    if (fdCat.value === "staff") rate += 1.00;
    if (fdCat.value === "senior_staff") rate += 1.50;
    const p = Number(fdP.value || 0);
    const d = Number(fdDays.value || 365);
    const res = computeFdMaturity(p, rate, d);
    container.querySelector("#fd-out-maturity").textContent = formatINR(res.maturity);
    container.querySelector("#fd-out-principal").textContent = formatINR(p);
    container.querySelector("#fd-out-interest").textContent = formatINR(res.interest);
    container.querySelector("#fd-out-rate").textContent = `${rate.toFixed(2)}% p.a.`;
    container.querySelector("#fd-out-method").textContent = res.method;
    container.querySelector("#fd-donut").innerHTML = renderDonutSvg(res.interest, p);
  };

  fdTen.addEventListener("change", () => {
    const [d] = fdTen.value.split("|");
    fdDays.value = d;
    updateFd();
  });
  [fdP, fdCat, fdDays].forEach((el) => el.addEventListener("input", updateFd));
  updateFd();
}
