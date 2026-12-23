import { apiPost } from "../api.js";
import { escapeHtml, formatINR, icon, renderPageHero, showToast } from "../utils.js";

export function renderDigital(data, container, params) {
  const { digitalServices, charges } = data;
  const { mobileBanking, internetBanking, atm, positivePay, demat, payments, panAadhaarConsequences } = digitalServices;
  let active = params.get("tab") || "overview";

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "payjan", label: "AJCCB PayJan App" },
    { id: "payments", label: "NEFT / RTGS / IMPS / UPI" },
    { id: "positive-pay", label: "Positive Pay System" },
    { id: "demat", label: "D-MAT & Franking" },
    { id: "pan-aadhaar", label: "PAN–Aadhaar (Sec 139AA)" }
  ];

  container.innerHTML = `
    ${renderPageHero("Digital Banking", "Digital Banking, Payments & D-MAT Hub", "All online banking channels — including fixed, fully working NEFT/RTGS/IMPS/UPI & Demand Draft pages that were broken on the old website.")}
    <section class="section">
      <div class="container">
        <div class="tabs" id="digital-tabs">
          ${tabs.map((t) => `<button type="button" class="tab-btn ${t.id === active ? "active" : ""}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`).join("")}
        </div>
        <div id="digital-panel"></div>
      </div>
    </section>
  `;

  const panel = container.querySelector("#digital-panel");

  const draw = () => {
    if (active === "overview") {
      panel.innerHTML = `
        <div class="grid-3">
          <div class="card card-hover">
            <span class="icon-tile emerald">${icon("smartphone")}</span>
            <h3>AJCCB PayJan Mobile Banking</h3>
            <p>24×7 IMPS, NEFT &amp; intra-bank transfers with zero current app fee and ₹50,000 daily transfer limit.</p>
            <div class="mt-3"><a href="#/digital?tab=payjan" class="btn btn-outline btn-sm">Details &amp; Forms</a></div>
          </div>
          <div class="card card-hover">
            <span class="icon-tile">${icon("lock")}</span>
            <h3>Internet Banking Portal</h3>
            <p>Dedicated HTTPS retail banking portal at netbanking.akolajanata.bank.in. Support: ${escapeHtml(internetBanking.supportPhone)}.</p>
            <div class="mt-3" style="display:flex; gap:8px; flex-wrap:wrap;">
              <a href="${escapeHtml(internetBanking.portalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Login ↗</a>
              <a href="${escapeHtml(internetBanking.formUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Form PDF</a>
            </div>
          </div>
          <div class="card card-hover">
            <span class="icon-tile gold">${icon("send")}</span>
            <h3>NEFT / RTGS / IMPS / UPI</h3>
            <p>Complete settlement timings, IFSC prefix (AKJB), CTS same-day clearing &amp; dedicated channel helpdesks.</p>
            <div class="mt-3"><a href="#/digital?tab=payments" class="btn btn-outline btn-sm">View Payment Desks</a></div>
          </div>
          <div class="card card-hover">
            <span class="icon-tile emerald">${icon("shield")}</span>
            <h3>Positive Pay System (PPS)</h3>
            <p>Pre-intimate cheque details before clearing to safeguard against cheque fraud and tampering.</p>
            <div class="mt-3"><a href="#/digital?tab=positive-pay" class="btn btn-outline btn-sm">Register Cheque Now</a></div>
          </div>
          <div class="card card-hover">
            <span class="icon-tile">${icon("building")}</span>
            <h3>ATM / Debit Card &amp; SMS</h3>
            <p>ATM card application, joint account mandate &amp; SMS pull alerts (balance, last 3 txns, cheque fate).</p>
            <div class="mt-3" style="display:flex; gap:8px; flex-wrap:wrap;">
              <a href="${escapeHtml(atm.formUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">ATM Form</a>
              <a href="${escapeHtml(positivePay.smsFormUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">SMS Form</a>
            </div>
          </div>
          <div class="card card-hover">
            <span class="icon-tile gold">${icon("fileText")}</span>
            <h3>CDSL D-MAT &amp; Franking</h3>
            <p>DP-23100 (IN-DP-210-2016): ₹0 opening, ₹0 BSDA ≤ ₹4L, ₹200 AMC, plus branch stamp franking facility.</p>
            <div class="mt-3"><a href="#/digital?tab=demat" class="btn btn-outline btn-sm">Tariffs &amp; Officials</a></div>
          </div>
        </div>
      `;
    } else if (active === "payjan") {
      panel.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <span class="pill pill-emerald mb-2">Official Mobile App</span>
            <h3 style="font-size:1.4rem;">${escapeHtml(mobileBanking.appName)}</h3>
            <p>Android Package: <code>${escapeHtml(mobileBanking.packageId)}</code></p>
            <ul class="card-feature-list">
              ${mobileBanking.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
            <dl class="review-dl mt-4">
              <div><dt>Daily Transfer Limit</dt><dd>${escapeHtml(mobileBanking.dailyLimit)}</dd></div>
              <div><dt>Service Fee</dt><dd>${escapeHtml(mobileBanking.fee)}</dd></div>
              <div><dt>App Helpline</dt><dd class="tabular">${escapeHtml(mobileBanking.helpline)}</dd></div>
              <div><dt>Support Desk</dt><dd class="tabular">${escapeHtml(mobileBanking.supportPhone)}</dd></div>
            </dl>
            <div class="mt-4" style="display:flex; gap:10px; flex-wrap:wrap;">
              <a href="${escapeHtml(mobileBanking.playStoreUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Download on Google Play ↗</a>
              <a href="https://akolajanata.bank.in/pdf/AJCCB-MobileBankingForm.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Application Form PDF</a>
              <a href="https://akolajanata.bank.in/pdf/AJCCB-PayJanActivationProcess.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Activation Guide PDF</a>
            </div>
          </div>
          <div class="card">
            <h3>Security &amp; Eligibility Rules</h3>
            <ul class="card-feature-list">
              ${mobileBanking.securityRules.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
            </ul>
            <div class="alert-box alert-warn mt-4">
              <strong>Support Email:</strong> <code>${escapeHtml(mobileBanking.supportEmail)}</code><br>
              Read full terms in <a href="https://akolajanata.bank.in/pdf/PayJan_MobileBankingTermsV2.pdf" target="_blank" rel="noopener noreferrer"><strong>PayJan Terms &amp; Conditions (V2) ↗</strong></a>
            </div>
          </div>
        </div>
      `;
    } else if (active === "payments") {
      panel.innerHTML = `
        <div class="alert-box alert-success mb-4">
          <strong>Legacy Bug Fixed:</strong> On the old website, <code>neft.php</code> and <code>draft.php</code> displayed broken 404 placeholder images. Below is the complete, verified reference for NEFT, RTGS, IMPS, UPI, NACH, CTS clearing, and Demand Drafts.
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Payment Channel</th><th>Availability</th><th>IFSC / Format</th><th>Support Desk</th><th>Overview</th></tr></thead>
            <tbody>
              ${payments.map((p) => `
                <tr>
                  <td><strong>${escapeHtml(p.channel)}</strong></td>
                  <td>${escapeHtml(p.availability)}</td>
                  <td class="tabular"><code>${escapeHtml(p.ifsc)}</code></td>
                  <td style="font-size:0.82rem;">${escapeHtml(p.email)}<br><span class="tabular">${escapeHtml(p.phone)}</span></td>
                  <td style="font-size:0.84rem;">${escapeHtml(p.note)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div class="card mt-4">
          <h3>Demand Draft / Pay Order / Bankers Cheque Quick Summary</h3>
          <p class="mb-2">Issued at all 37 branches for our branches, HDFC Bank correspondent locations, and Nationalised Banks.</p>
          <a href="#/charges" class="btn btn-outline btn-sm">View Full DD / PO / TT Fee Schedule →</a>
        </div>
      `;
    } else if (active === "positive-pay") {
      panel.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <div class="card">
            <h3 class="mt-0">Positive Pay Cheque Pre-Intimation</h3>
            <p class="mb-3">Register cheque details before presentation to prevent tampering fraud. Saved securely in this portal's SQLite database with CSRF protection.</p>
            <form id="pps-form" novalidate>
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="pps-acc">Account Number <span class="req">*</span></label>
                  <input type="text" id="pps-acc" class="form-control tabular" required placeholder="Enter account number">
                </div>
                <div class="form-group">
                  <label class="form-label" for="pps-chq">6-Digit Cheque No. <span class="req">*</span></label>
                  <input type="text" id="pps-chq" class="form-control tabular" maxlength="6" required placeholder="e.g., 045821">
                </div>
                <div class="form-group">
                  <label class="form-label" for="pps-date">Cheque Date <span class="req">*</span></label>
                  <input type="date" id="pps-date" class="form-control" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="pps-amt">Amount (₹) <span class="req">*</span></label>
                  <input type="number" id="pps-amt" class="form-control tabular" min="1" step="0.01" required placeholder="e.g., 75000">
                </div>
                <div class="form-group full">
                  <label class="form-label" for="pps-payee">Payee / Beneficiary Name <span class="req">*</span></label>
                  <input type="text" id="pps-payee" class="form-control" required placeholder="Exact name written on cheque">
                </div>
                <div class="form-group full">
                  <label class="form-label" for="pps-mob">Registered Mobile Number <span class="req">*</span></label>
                  <input type="tel" id="pps-mob" class="form-control tabular" maxlength="10" required placeholder="10-digit mobile">
                </div>
              </div>
              <div id="pps-result" class="mt-3"></div>
              <button type="submit" class="btn btn-primary mt-3">Register Positive Pay Intimation</button>
            </form>
          </div>
          <div class="card">
            <h3>Official App &amp; SMS Facility</h3>
            <p>Positive Pay Helpline: <strong class="tabular">${escapeHtml(positivePay.helpline)}</strong></p>
            <p class="mt-2"><strong>SMS Pull Alerts (Form ${escapeHtml(positivePay.smsFormCode)}):</strong></p>
            <ul class="card-feature-list">
              ${positivePay.smsPullFeatures.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
            <div class="alert-box alert-info mt-3">
              Your mobile number must be registered with the bank. Remember: RBI Continuous Same-Day Clearing is live w.e.f. <strong>04-Oct-2025</strong>.
            </div>
            <div class="mt-3" style="display:flex; gap:10px; flex-wrap:wrap;">
              <a href="${escapeHtml(positivePay.smsFormUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">SMS Form PDF ↗</a>
              <a href="${escapeHtml(positivePay.apkUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Official APK Link ↗</a>
            </div>
          </div>
        </div>
      `;

      const form = panel.querySelector("#pps-form");
      const out = panel.querySelector("#pps-result");
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        out.innerHTML = "";
        try {
          const res = await apiPost("/api/positive-pay", {
            accountNo: panel.querySelector("#pps-acc").value,
            chequeNo: panel.querySelector("#pps-chq").value,
            chequeDate: panel.querySelector("#pps-date").value,
            amount: Number(panel.querySelector("#pps-amt").value),
            payeeName: panel.querySelector("#pps-payee").value,
            mobile: panel.querySelector("#pps-mob").value
          });
          out.innerHTML = `
            <div class="alert-box alert-success">
              <strong>Positive Pay Registered!</strong> Ref: <code class="tabular">${escapeHtml(res.ppsRef)}</code><br>
              Cheque <strong>${escapeHtml(res.chequeNo)}</strong> for <strong>${formatINR(res.amount, 2)}</strong> to ${escapeHtml(res.payeeName)} (${escapeHtml(res.accountNoMasked)}).<br>
              <small>${escapeHtml(res.note)}</small>
            </div>
          `;
          form.reset();
          showToast("Positive Pay intimation saved securely.", "success");
        } catch (err) {
          out.innerHTML = `<div class="alert-box alert-error">${escapeHtml(err.message)}</div>`;
        }
      });
    } else if (active === "demat") {
      panel.innerHTML = `
        <div class="grid-2 mb-4">
          <div class="card">
            <span class="pill pill-gold mb-2">${escapeHtml(demat.dpId)}</span>
            <h3>CDSL Depository &amp; Franking Services</h3>
            <p>Permanent Registration: <strong>${escapeHtml(demat.regNo)}</strong></p>
            <p class="mt-2"><strong>Timings:</strong> ${escapeHtml(demat.timings)}</p>
            <p class="mt-2"><strong>Franking Machine Facility:</strong> Available at branches for non-judicial stamp adjudication of agreements, undertakings, affidavits, and Power of Attorney documents.</p>
            <div class="mt-3" style="display:flex; gap:8px; flex-wrap:wrap;">
              ${demat.externalPortals.map((ep) => `<a href="${escapeHtml(ep.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${escapeHtml(ep.name)} ↗</a>`).join("")}
            </div>
          </div>
          <div class="card">
            <h3>D-MAT Officials &amp; Escalation</h3>
            <div style="display:flex; flex-direction:column; gap:10px; margin-top:10px;">
              ${demat.officials.map((o) => `
                <div style="padding:10px 12px; background:var(--navy-50); border:1px solid var(--border); border-radius:8px;">
                  <div style="font-size:0.74rem; font-weight:700; color:var(--gold-600); text-transform:uppercase;">${escapeHtml(o.role)}</div>
                  <strong style="color:var(--navy-900);">${escapeHtml(o.name)}</strong>
                  <div style="font-size:0.82rem; color:var(--ink-secondary);">${escapeHtml(o.phone)} · ${escapeHtml(o.email)}</div>
                </div>
              `).join("")}
            </div>
            <p class="form-hint mt-2">Dedicated Desks: ${demat.emails.map((e) => escapeHtml(e)).join(" · ")}</p>
          </div>
        </div>

        <h3>D-MAT &amp; BSDA Tariff Schedule (Non-refundable, subject to GST)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Service / Holding Slab</th><th>Charge</th></tr></thead>
            <tbody>
              ${charges.demat.map((d) => `<tr><td><strong>${escapeHtml(d.item)}</strong></td><td>${escapeHtml(d.charge)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (active === "pan-aadhaar") {
      panel.innerHTML = `
        <div class="card">
          <span class="pill pill-red mb-2">Section 139AA · Income Tax Act 1961</span>
          <h3>Mandatory PAN–Aadhaar Linking</h3>
          <p class="mb-3">Failure to link PAN with Aadhaar renders PAN inoperative, directly affecting tax refunds, TDS deductions, and banking compliance:</p>
          <ul class="card-feature-list">
            ${panAadhaarConsequences.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
          </ul>
          <div class="mt-4" style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="https://eportal.incometax.gov.in/iec/foservices/#/pre-login/link-aadhaar-status" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Check Link Status (Govt Portal) ↗</a>
            <a href="https://eportal.incometax.gov.in/iec/foservices/#/pre-login/bl-link-aadhaar" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Link PAN–Aadhaar Online ↗</a>
          </div>
        </div>
      `;
    }
  };

  draw();
  container.querySelectorAll("#digital-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      active = btn.dataset.tab;
      container.querySelectorAll("#digital-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      draw();
    });
  });
}
