import { apiGet, apiPost } from "../api.js";
import { escapeHtml, formatDate, renderPageHero, showToast } from "../utils.js";

export function renderSupport(data, container, params) {
  const { grievance } = data;
  let active = params.get("tab") || "protect";
  const tabs = [
    { id: "protect", label: "Customer Protect (Complaint)" },
    { id: "track", label: "Track Ticket" },
    { id: "escalation", label: "Escalation Matrix" },
    { id: "liability", label: "Fraud Liability Policy" },
    { id: "cyber-safety", label: "10 Cyber Safety Rules" },
    { id: "feedback", label: "Feedback" }
  ];

  container.innerHTML = `
    ${renderPageHero("Support & Security", "Customer Protect, Grievances & Safe Banking", `Toll-Free Helpline: ${grievance.tollFree} (${grievance.hours}) · Report unauthorized transactions immediately.`)}
    <section class="section">
      <div class="container">
        <div class="tabs" id="sup-tabs">
          ${tabs.map((t) => `<button type="button" class="tab-btn ${t.id === active ? "active" : ""}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`).join("")}
        </div>
        <div id="sup-panel"></div>
      </div>
    </section>
  `;

  const panel = container.querySelector("#sup-panel");

  const draw = () => {
    if (active === "protect") {
      panel.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <div class="card">
            <h3 class="mt-0">Register Urgent / Digital Banking Request</h3>
            <p class="mb-3">All 9 official Customer Protect categories — backed by SQLite persistence, CSRF protection, and automatic desk routing.</p>
            <form id="grv-form" novalidate>
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="grv-name">Customer Name <span class="req">*</span></label>
                  <input type="text" id="grv-name" class="form-control" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="grv-acc">Account Number <span class="req">*</span></label>
                  <input type="text" id="grv-acc" class="form-control tabular" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="grv-mob">Mobile Number <span class="req">*</span></label>
                  <input type="tel" id="grv-mob" class="form-control tabular" maxlength="10" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="grv-email">Email Address <span class="req">*</span></label>
                  <input type="email" id="grv-email" class="form-control" required>
                </div>
                <div class="form-group full">
                  <label class="form-label" for="grv-cat">Problem Description <span class="req">*</span></label>
                  <select id="grv-cat" class="form-control" required>
                    <option value="">— Select Issue Category —</option>
                    ${grievance.complaintCategories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="grv-ref">Transaction Reference / UTR (Optional)</label>
                  <input type="text" id="grv-ref" class="form-control tabular">
                </div>
                <div class="form-group">
                  <label class="form-label" for="grv-date">Transaction Date (Optional)</label>
                  <input type="date" id="grv-date" class="form-control">
                </div>
                <div class="form-group full">
                  <label class="form-label" for="grv-desc">Additional Notes (Optional)</label>
                  <textarea id="grv-desc" class="form-control" rows="3" maxlength="600" placeholder="Briefly describe the issue (never enter OTP, PIN, or password)…"></textarea>
                </div>
              </div>
              <div id="grv-result" class="mt-3"></div>
              <button type="submit" class="btn btn-danger mt-3">Submit Customer Protect Ticket</button>
            </form>
          </div>
          <div class="card">
            <h3>Immediate Emergency Action</h3>
            <div class="alert-box alert-error mt-2">
              <strong>Suspected Fraud or Lost Card?</strong><br>
              Call Toll-Free <strong class="tabular">${escapeHtml(grievance.tollFree)}</strong> (${escapeHtml(grievance.hours)}) immediately and file a ticket here to preserve zero-liability eligibility (report within 3 working days).
            </div>
            <ul class="card-feature-list mt-3">
              <li>Shadow reversal within <strong>10 working days</strong> (value-dated)</li>
              <li>Final resolution within <strong>90 days</strong></li>
              <li>Automatic routing to ATM, UPI, IMPS, or Net Banking desk</li>
              <li>Account number is masked on all receipts &amp; lookups</li>
            </ul>
          </div>
        </div>
      `;

      const form = panel.querySelector("#grv-form");
      const out = panel.querySelector("#grv-result");
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        out.innerHTML = "";
        try {
          const res = await apiPost("/api/complaints", {
            customerName: panel.querySelector("#grv-name").value,
            accountNo: panel.querySelector("#grv-acc").value,
            mobile: panel.querySelector("#grv-mob").value,
            email: panel.querySelector("#grv-email").value,
            category: panel.querySelector("#grv-cat").value,
            referenceNo: panel.querySelector("#grv-ref").value,
            txnDate: panel.querySelector("#grv-date").value,
            description: panel.querySelector("#grv-desc").value
          });
          out.innerHTML = `
            <div class="alert-box alert-success">
              <strong>Ticket Logged!</strong> ID: <code class="tabular">${escapeHtml(res.ticketId)}</code><br>
              Routed to: <strong>${escapeHtml(res.escalationEmail)}</strong> (${escapeHtml(res.escalationPhone)})<br>
              <small>${escapeHtml(res.slaNote)}</small>
            </div>
          `;
          form.reset();
          showToast(`Ticket ${res.ticketId} created.`, "success");
        } catch (err) {
          out.innerHTML = `<div class="alert-box alert-error">${escapeHtml(err.message)}</div>`;
        }
      });
    } else if (active === "track") {
      panel.innerHTML = `
        <div class="card" style="max-width:640px;">
          <h3 class="mt-0">Track Grievance Ticket</h3>
          <p class="mb-3">Enter your Ticket ID and the last 4 digits of your registered mobile number (protects against unauthorized enumeration).</p>
          <form id="grv-track-form" class="form-grid">
            <div class="form-group">
              <label class="form-label" for="tk-id">Ticket ID</label>
              <input type="text" id="tk-id" class="form-control tabular" placeholder="GRV-2026-XXXXXX" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="tk-last4">Mobile Last 4 Digits</label>
              <input type="text" id="tk-last4" class="form-control tabular" maxlength="4" placeholder="1234" required>
            </div>
            <div class="form-group full">
              <button type="submit" class="btn btn-primary">Check Ticket Status</button>
            </div>
          </form>
          <div id="tk-out" class="mt-3"></div>
        </div>
      `;
      panel.querySelector("#grv-track-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const id = panel.querySelector("#tk-id").value.trim().toUpperCase();
        const l4 = panel.querySelector("#tk-last4").value.trim();
        const out = panel.querySelector("#tk-out");
        out.innerHTML = "";
        try {
          const r = await apiGet(`/api/complaints/status/${encodeURIComponent(id)}?mobileLast4=${encodeURIComponent(l4)}`);
          out.innerHTML = `
            <div class="alert-box alert-info">
              <strong>${escapeHtml(r.ticket_id)}</strong> — <span class="pill pill-emerald">${escapeHtml(r.status)}</span>
              <dl class="review-dl mt-2">
                <div><dt>Customer</dt><dd>${escapeHtml(r.customer_name)}</dd></div>
                <div><dt>Account (Masked)</dt><dd class="tabular">${escapeHtml(r.account_no_masked)}</dd></div>
                <div><dt>Category</dt><dd>${escapeHtml(r.category)}</dd></div>
                <div><dt>Created</dt><dd>${formatDate(r.created_at)}</dd></div>
                <div><dt>Assigned Desk</dt><dd>${escapeHtml(r.escalation_email)} (${escapeHtml(r.escalation_phone)})</dd></div>
                <div><dt>SLA Note</dt><dd>${escapeHtml(r.sla_note)}</dd></div>
              </dl>
            </div>
          `;
        } catch (err) {
          out.innerHTML = `<div class="alert-box alert-error">${escapeHtml(err.message)}</div>`;
        }
      });
    } else if (active === "escalation") {
      panel.innerHTML = `
        <h3 class="mt-0">Level 1 — Channel Support Desks</h3>
        <div class="table-wrap mb-4">
          <table class="data-table">
            <thead><tr><th>Department / Channel</th><th>Email ID</th><th>Contact / Ext</th></tr></thead>
            <tbody>
              ${grievance.level1.map((l) => `<tr><td><strong>${escapeHtml(l.channel)}</strong></td><td>${escapeHtml(l.email)}</td><td class="tabular">${escapeHtml(l.contact)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <h3>Level 2 — Senior Escalation Officers</h3>
        <div class="grid-3">
          ${grievance.level2.map((o) => `
            <div class="card" style="border-top:3px solid var(--gold-500);">
              <span class="pill pill-gold mb-1">${escapeHtml(o.role)}</span>
              <h3>${escapeHtml(o.name)}</h3>
              <p class="tabular">Mobile: <strong>${escapeHtml(o.mobile)}</strong></p>
              <p style="font-size:0.84rem; word-break:break-all;">${escapeHtml(o.email)}</p>
            </div>
          `).join("")}
        </div>
        <div class="alert-box alert-info mt-4">
          <strong>Note:</strong> For branch-specific escalation, use the 37 branch emails and mobile numbers in the <a href="#/branches"><strong>Branch Directory</strong></a>. Demat/investor grievances can also be escalated to CDSL, SmartODR, and SEBI SCORES.
        </div>
      `;
    } else if (active === "liability") {
      panel.innerHTML = `
        <h3 class="mt-0">Customer Relations Policy — Unauthorized Electronic Transactions</h3>
        <p class="mb-3">Summarized from the bank's official 5-page Customer Relations Policy (available in Downloads).</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Scenario</th><th>Reporting Time Window</th><th>Customer Liability</th></tr></thead>
            <tbody>
              ${grievance.liabilityMatrix.map((m) => `<tr><td><strong>${escapeHtml(m.scenario)}</strong></td><td>${escapeHtml(m.window)}</td><td>${escapeHtml(m.liability)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="grid-2 mt-4">
          <div class="card"><strong>Shadow Reversal Timeline:</strong><p class="mt-1">${escapeHtml(grievance.resolutionTimelines.shadowReversal)}</p></div>
          <div class="card"><strong>Final Resolution Timeline:</strong><p class="mt-1">${escapeHtml(grievance.resolutionTimelines.finalResolution)}</p></div>
        </div>
      `;
    } else if (active === "cyber-safety") {
      panel.innerHTML = `
        <div class="card">
          <span class="pill pill-gold mb-2">10-Point Safe Digital Banking Advisory</span>
          <h3>Protect Yourself Against Online Banking Fraud</h3>
          <ol style="padding-left:22px; line-height:1.9; color:var(--ink-secondary); margin-top:14px;">
            ${grievance.cyberSafetyTips.map((t) => `<li><strong>${escapeHtml(t)}</strong></li>`).join("")}
          </ol>
          <div class="mt-4">
            <a href="https://akolajanata.bank.in/tender/Safe_digital_banking_practices.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Download Official PDF ↗</a>
          </div>
        </div>
      `;
    } else if (active === "feedback") {
      panel.innerHTML = `
        <div class="card" style="max-width:680px;">
          <h3 class="mt-0">Share Your Feedback</h3>
          <p class="mb-3">Help us improve branch and digital banking services across all 37 branches.</p>
          <form id="fb-form" novalidate>
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label" for="fb-name">Full Name <span class="req">*</span></label>
                <input type="text" id="fb-name" class="form-control" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="fb-phone">Contact No. <span class="req">*</span></label>
                <input type="tel" id="fb-phone" class="form-control tabular" maxlength="10" required>
              </div>
              <div class="form-group full">
                <label class="form-label" for="fb-email">Email Address <span class="req">*</span></label>
                <input type="email" id="fb-email" class="form-control" required>
              </div>
              <div class="form-group full">
                <label class="form-label" for="fb-msg">Message <span class="req">*</span></label>
                <textarea id="fb-msg" class="form-control" rows="4" maxlength="1500" required placeholder="Share your experience or suggestion (min 10 characters)…"></textarea>
              </div>
            </div>
            <div id="fb-result" class="mt-3"></div>
            <button type="submit" class="btn btn-primary mt-3">Submit Feedback</button>
          </form>
        </div>
      `;
      const form = panel.querySelector("#fb-form");
      const out = panel.querySelector("#fb-result");
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        out.innerHTML = "";
        try {
          const res = await apiPost("/api/feedback", {
            name: panel.querySelector("#fb-name").value,
            contactNo: panel.querySelector("#fb-phone").value,
            email: panel.querySelector("#fb-email").value,
            message: panel.querySelector("#fb-msg").value
          });
          out.innerHTML = `<div class="alert-box alert-success"><strong>Thank you!</strong> Reference: <code>${escapeHtml(res.feedbackId)}</code> — ${escapeHtml(res.message)}</div>`;
          form.reset();
          showToast("Feedback received!", "success");
        } catch (err) {
          out.innerHTML = `<div class="alert-box alert-error">${escapeHtml(err.message)}</div>`;
        }
      });
    }
  };

  draw();
  container.querySelectorAll("#sup-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      active = btn.dataset.tab;
      container.querySelectorAll("#sup-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      draw();
    });
  });
}
