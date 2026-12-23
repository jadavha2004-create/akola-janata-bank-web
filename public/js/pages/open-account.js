import { apiGet, apiPost } from "../api.js";
import {
  calculateAge,
  escapeHtml,
  formatDate,
  formatINR,
  isValidAadhaar,
  isValidEmail,
  isValidMobile,
  isValidPAN,
  isValidPincode,
  maskAadhaar,
  maskPAN,
  renderPageHero,
  showToast
} from "../utils.js";

const STEPS = [
  "Account & Branch",
  "Personal Details",
  "KYC & Address",
  "Nominee & Services",
  "Docs & Consent",
  "Review & Submit"
];

const DOC_SLOTS = [
  { key: "pan", label: "PAN Card Copy", hint: "Clear scan/photo (PDF, JPG, PNG · max 2 MB)" },
  { key: "aadhaarFront", label: "Aadhaar Card (Front)", hint: "Mask first 8 digits if preferred (max 2 MB)" },
  { key: "aadhaarBack", label: "Aadhaar Card (Back)", hint: "Address side (max 2 MB)" },
  { key: "photo", label: "Passport-Size Photograph", hint: "Recent color photo (JPG/PNG · max 2 MB)" },
  { key: "signature", label: "Specimen Signature", hint: "Signed on plain white paper (max 2 MB)" },
  { key: "addressProof", label: "Additional Address Proof (Optional)", hint: "Utility bill / Passport / Voter ID (max 2 MB)" }
];

const INITIAL_STATE = (preBranchId) => ({
  step: 0,
  accountType: "SAVINGS_REGULAR",
  branchId: preBranchId || 1,
  fullName: "",
  dob: "",
  gender: "",
  maritalStatus: "Single",
  guardianOrFather: "",
  motherName: "",
  occupation: "",
  annualIncome: "",
  education: "Graduate",
  nationality: "Indian",
  pan: "",
  aadhaar: "",
  mobile: "",
  otpSent: false,
  generatedOtp: "",
  otpInput: "",
  otpVerified: false,
  email: "",
  currentAddress: { line1: "", line2: "", city: "", district: "", state: "Maharashtra", pincode: "" },
  sameAsCurrent: true,
  permanentAddress: { line1: "", line2: "", city: "", district: "", state: "Maharashtra", pincode: "" },
  modeOfOperation: "Single",
  nomineeOptOut: false,
  nominees: [{ name: "", relationship: "Spouse", dob: "", percentage: 100, guardianName: "" }],
  initialDeposit: 5000,
  services: {
    debitCard: true,
    internetBanking: true,
    mobileBanking: true,
    smsAlerts: true,
    eStatement: true,
    chequeBook: true
  },
  documents: {},
  declarations: {
    indianTaxResident: false,
    isPep: false,
    kycConsent: false,
    termsAccepted: false
  },
  receipt: null
});

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
}

export function renderOpenAccount(data, container, params) {
  const preBranchId = Number(params.get("branchId") || 0) || 1;
  let activeTab = params.get("tab") === "track" ? "track" : "apply";
  const state = INITIAL_STATE(data.branches.some((b) => b.id === preBranchId) ? preBranchId : 1);

  container.innerHTML = `
    ${renderPageHero("Open Account", "Open a New Bank Account Online", "Complete KYC, nominee, document upload, and branch selection in 6 secure steps — with live PAN/Aadhaar validation and instant printable receipt.")}
    <section class="section">
      <div class="container">
        <div class="tabs no-print" id="oa-tabs">
          <button type="button" class="tab-btn ${activeTab === "apply" ? "active" : ""}" data-tab="apply">Open New Account</button>
          <button type="button" class="tab-btn ${activeTab === "track" ? "active" : ""}" data-tab="track">Track Existing Application</button>
        </div>
        <div id="oa-panel"></div>
      </div>
    </section>
  `;

  const panel = container.querySelector("#oa-panel");

  const renderTrackTab = () => {
    panel.innerHTML = `
      <div class="card" style="max-width:700px;">
        <h3 class="mt-0">Track Account Application Status</h3>
        <p class="mb-3">Enter your application reference number and the last 4 digits of your registered mobile number.</p>
        <form id="oa-track-form" class="form-grid">
          <div class="form-group">
            <label class="form-label" for="tr-ref">Application Reference No.</label>
            <input type="text" id="tr-ref" class="form-control tabular" placeholder="AJCCB-2026-XXXXXX" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="tr-last4">Mobile Last 4 Digits</label>
            <input type="text" id="tr-last4" class="form-control tabular" maxlength="4" placeholder="1234" required>
          </div>
          <div class="form-group full">
            <button type="submit" class="btn btn-primary">Check Application Status</button>
          </div>
        </form>
        <div id="tr-result" class="mt-4"></div>
      </div>
    `;
    panel.querySelector("#oa-track-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const ref = panel.querySelector("#tr-ref").value.trim().toUpperCase();
      const l4 = panel.querySelector("#tr-last4").value.trim();
      const out = panel.querySelector("#tr-result");
      out.innerHTML = "";
      try {
        const r = await apiGet(`/api/accounts/status/${encodeURIComponent(ref)}?mobileLast4=${encodeURIComponent(l4)}`);
        const activeServices = Object.entries(r.services || {}).filter(([, v]) => v).map(([k]) => k).join(", ") || "None";
        out.innerHTML = `
          <div class="receipt-card" style="padding:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
              <strong style="font-size:1.1rem; color:var(--navy-900);">${escapeHtml(r.refNo)}</strong>
              <span class="pill pill-emerald">${escapeHtml(r.status.replaceAll("_", " "))}</span>
            </div>
            <p class="alert-box alert-info mb-3">${escapeHtml(r.statusNote)}</p>
            <dl class="review-dl">
              <div><dt>Applicant</dt><dd>${escapeHtml(r.fullName)}</dd></div>
              <div><dt>Account Type</dt><dd>${escapeHtml(r.accountType)}</dd></div>
              <div><dt>Home Branch</dt><dd>${escapeHtml(r.branchName)}</dd></div>
              <div><dt>Submitted On</dt><dd>${formatDate(r.createdAt)}</dd></div>
              <div><dt>PAN (Masked)</dt><dd class="tabular">${escapeHtml(r.panMasked)}</dd></div>
              <div><dt>Aadhaar (Masked)</dt><dd class="tabular">${escapeHtml(r.aadhaarMasked)}</dd></div>
              <div><dt>Initial Deposit Commitment</dt><dd class="tabular">${formatINR(r.initialDeposit)}</dd></div>
              <div><dt>Documents Verified</dt><dd>${(r.documents || []).length} file(s)</dd></div>
              <div style="grid-column:1/-1;"><dt>Selected Services</dt><dd>${escapeHtml(activeServices)}</dd></div>
            </dl>
          </div>
        `;
      } catch (err) {
        out.innerHTML = `<div class="alert-box alert-error">${escapeHtml(err.message)}</div>`;
      }
    });
  };

  const renderReceipt = (res) => {
    const s = res.summary;
    const svcNames = {
      debitCard: "RuPay Debit Card",
      internetBanking: "Internet Banking",
      mobileBanking: "PayJan Mobile Banking",
      smsAlerts: "SMS Alerts",
      eStatement: "E-Statement",
      chequeBook: "Cheque Book"
    };
    const enabledSvc = Object.entries(s.services || {}).filter(([, v]) => v).map(([k]) => svcNames[k] || k);

    panel.innerHTML = `
      <div class="receipt-card">
        <div class="receipt-head">
          <div style="display:flex; gap:14px; align-items:flex-start;">
            <img src="/assets/logo.png" alt="Akola Janata Bank logo" width="54" height="54" class="brand-logo-img" style="border:1px solid var(--border); padding:4px; background:#fff;">
            <div>
              <span class="pill pill-emerald mb-1">Application Submitted Securely</span>
              <h2 style="margin:6px 0 4px; color:var(--navy-900);">Account Opening Acknowledgement</h2>
              <p class="text-muted" style="margin:0;">The Akola Janata Commercial Co-Operative Bank Ltd., Akola · ${formatDate(res.createdAt)}</p>
            </div>
          </div>
          <div class="ref-badge">${escapeHtml(res.refNo)}</div>
        </div>

        <div class="alert-box alert-success mb-4">
          <strong>Next Step:</strong> ${escapeHtml(res.statusNote)}
        </div>

        <dl class="review-dl">
          <div><dt>Applicant Full Name</dt><dd>${escapeHtml(s.fullName)}</dd></div>
          <div><dt>Account Type</dt><dd>${escapeHtml(s.accountType)}</dd></div>
          <div><dt>Selected Home Branch</dt><dd>${escapeHtml(s.branch)}</dd></div>
          <div><dt>Branch Contact</dt><dd class="tabular">${escapeHtml(s.branchPhone)} · ${escapeHtml(s.branchEmail)}</dd></div>
          <div><dt>PAN (Masked)</dt><dd class="tabular">${escapeHtml(s.panMasked)}</dd></div>
          <div><dt>Aadhaar (Masked)</dt><dd class="tabular">${escapeHtml(s.aadhaarMasked)}</dd></div>
          <div><dt>Registered Mobile / Email</dt><dd>XXXXXX${escapeHtml(s.mobileLast4)} · ${escapeHtml(s.email)}</dd></div>
          <div><dt>Mode of Operation</dt><dd>${escapeHtml(s.modeOfOperation)}</dd></div>
          <div><dt>Nominees Registered</dt><dd>${s.nomineeCount}</dd></div>
          <div><dt>Initial Deposit Intended</dt><dd class="tabular">${formatINR(s.initialDeposit)}</dd></div>
          <div><dt>Uploaded Documents</dt><dd>${s.documentsCount} verified file(s)</dd></div>
          <div><dt>Banking Services</dt><dd>${escapeHtml(enabledSvc.join(", ") || "None")}</dd></div>
        </dl>

        <div class="alert-box alert-info mt-4">
          <strong>Carry to Branch for Final KYC Sign-off:</strong> Original PAN Card, Original Aadhaar Card (or OVD), 2 passport-size photographs, and initial deposit cheque/cash if applicable.
        </div>

        <div class="wizard-actions no-print">
          <button type="button" class="btn btn-outline" id="oa-new-btn">Start Another Application</button>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="oa-print-btn">Print / Save PDF Receipt</button>
            <button type="button" class="btn btn-gold" id="oa-go-track-btn">Track Status →</button>
          </div>
        </div>
      </div>
    `;
    panel.querySelector("#oa-print-btn").addEventListener("click", () => window.print());
    panel.querySelector("#oa-new-btn").addEventListener("click", () => {
      Object.assign(state, INITIAL_STATE(1));
      renderWizard();
    });
    panel.querySelector("#oa-go-track-btn").addEventListener("click", () => {
      activeTab = "track";
      container.querySelectorAll("#oa-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === "track"));
      renderTrackTab();
      const refInput = panel.querySelector("#tr-ref");
      const l4Input = panel.querySelector("#tr-last4");
      if (refInput) refInput.value = res.refNo;
      if (l4Input) l4Input.value = s.mobileLast4;
    });
  };

  const validateStep = (s) => {
    if (s === 0) {
      if (!state.accountType) return "Please select an account type.";
      if (!state.branchId) return "Please select a home branch.";
      return null;
    }
    if (s === 1) {
      if (state.fullName.trim().length < 3) return "Full legal name is required (at least 3 characters).";
      if (!state.dob) return "Please enter your Date of Birth.";
      const age = calculateAge(state.dob);
      if (age < 0 || age > 120) return "Please enter a valid Date of Birth.";
      if (state.accountType === "SAVINGS_MINOR" && age >= 18) return "Minor Savings Account is only for applicants under 18 years old.";
      if (state.accountType === "SAVINGS_SENIOR" && age < 60) return "Senior Citizen Savings Account requires age 60 or above.";
      const acct = data.accountTypes.find((t) => t.id === state.accountType);
      if (acct && acct.minAge >= 18 && age < 18) return "Applicants under 18 must select Minor Savings Account (or Fixed/Recurring Deposit).";
      if (!state.gender) return "Please select gender.";
      if (state.guardianOrFather.trim().length < 2) return "Father's / Spouse's / Guardian's name is required.";
      if (state.motherName.trim().length < 2) return "Mother's name is required.";
      if (!state.occupation) return "Please select occupation.";
      if (!state.annualIncome) return "Please select annual income range.";
      return null;
    }
    if (s === 2) {
      if (!isValidPAN(state.pan)) return "Enter a valid 10-character PAN (e.g., ABCDE1234F).";
      if (!isValidAadhaar(state.aadhaar)) return "Enter a valid 12-digit Aadhaar number (checked with UIDAI Verhoeff checksum).";
      if (!isValidMobile(state.mobile)) return "Enter a valid 10-digit Indian mobile number starting with 6–9.";
      if (!state.otpVerified) return "Please complete the mobile OTP verification step.";
      if (!isValidEmail(state.email)) return "Enter a valid email address.";
      if (state.currentAddress.line1.trim().length < 5 || !state.currentAddress.city.trim() || !state.currentAddress.state.trim() || !isValidPincode(state.currentAddress.pincode)) {
        return "Complete your current address including a valid 6-digit Indian pincode.";
      }
      if (!state.sameAsCurrent) {
        if (state.permanentAddress.line1.trim().length < 5 || !state.permanentAddress.city.trim() || !state.permanentAddress.state.trim() || !isValidPincode(state.permanentAddress.pincode)) {
          return "Complete your permanent address including a valid 6-digit Indian pincode.";
        }
      }
      return null;
    }
    if (s === 3) {
      if (!state.nomineeOptOut) {
        if (!state.nominees.length) return "Add at least one nominee or check 'Opt out of nomination'.";
        let sum = 0;
        for (const n of state.nominees) {
          if (n.name.trim().length < 2 || !n.relationship || !n.dob) return "Complete name, relationship, and DOB for every nominee.";
          if (calculateAge(n.dob) < 18 && n.guardianName.trim().length < 2) return `Guardian name is required for minor nominee "${n.name}".`;
          const pct = Number(n.percentage);
          if (!Number.isFinite(pct) || pct <= 0 || pct > 100) return "Each nominee share must be between 1% and 100%.";
          sum += pct;
        }
        if (Math.round(sum) !== 100) return `Total nominee allocation must equal 100% (currently ${sum}%).`;
      }
      return null;
    }
    if (s === 4) {
      if (!state.declarations.indianTaxResident) return "Please confirm Indian Tax Residency / FATCA declaration.";
      if (!state.declarations.kycConsent) return "Please consent to KYC verification.";
      if (!state.declarations.termsAccepted) return "Please accept the Bank Terms & Conditions and Customer Relations Policy.";
      return null;
    }
    return null;
  };

  const renderWizard = () => {
    if (state.receipt) return renderReceipt(state.receipt);
    const branch = data.branches.find((b) => b.id === Number(state.branchId)) || data.branches[0];
    const acctType = data.accountTypes.find((t) => t.id === state.accountType) || data.accountTypes[0];

    const stepperHtml = `
      <div class="stepper" role="navigation" aria-label="Account opening steps">
        ${STEPS.map((label, idx) => `
          <button type="button" class="step-item ${idx === state.step ? "active" : idx < state.step ? "done" : ""}" data-jump="${idx}">
            <span class="step-num">${idx < state.step ? "✓" : idx + 1}</span>
            <span>${escapeHtml(label)}</span>
          </button>
        `).join("")}
      </div>
    `;

    let bodyHtml = "";

    if (state.step === 0) {
      bodyHtml = `
        <h3 class="mt-0">Step 1: Choose Account Type &amp; Home Branch</h3>
        <p class="text-muted mb-3">Select from savings, current, deposit, or Demat accounts and assign your preferred branch among all 37 branches.</p>
        <div class="acct-type-grid mb-4">
          ${data.accountTypes.map((t) => `
            <button type="button" class="acct-type-card ${state.accountType === t.id ? "selected" : ""}" data-acct="${t.id}">
              <div class="acct-type-top">
                <span class="acct-type-name">${escapeHtml(t.name)}</span>
                <span class="acct-type-rate">${escapeHtml(t.rate)}</span>
              </div>
              <div style="font-size:0.74rem; color:var(--gold-600); font-weight:700; margin-bottom:4px;">${escapeHtml(t.category)}</div>
              <p style="font-size:0.82rem; color:var(--ink-secondary); margin:0;">${escapeHtml(t.summary)}</p>
            </button>
          `).join("")}
        </div>
        <div class="form-grid">
          <div class="form-group full">
            <label class="form-label" for="oa-branch">Preferred Home Branch (37 Branches) <span class="req">*</span></label>
            <select id="oa-branch" class="form-control">
              ${data.branches.map((b) => `<option value="${b.id}" ${b.id === Number(state.branchId) ? "selected" : ""}>${escapeHtml(b.name)} — ${escapeHtml(b.district)}, ${escapeHtml(b.state)} (${escapeHtml(b.pincode)})</option>`).join("")}
            </select>
          </div>
          <div class="form-group full">
            <div class="alert-box alert-info">
              <strong>Selected Branch:</strong> ${escapeHtml(branch.name)} — ${escapeHtml(branch.address)}<br>
              <span class="tabular">Phone: ${escapeHtml(branch.phone)}</span> · Email: ${escapeHtml(branch.email)}
            </div>
          </div>
        </div>
      `;
    } else if (state.step === 1) {
      const age = state.dob ? calculateAge(state.dob) : null;
      bodyHtml = `
        <h3 class="mt-0">Step 2: Personal &amp; Identity Details</h3>
        <p class="text-muted mb-3">Enter details strictly matching your PAN &amp; Aadhaar card for smooth branch KYC verification.</p>
        <div class="form-grid">
          <div class="form-group full">
            <label class="form-label" for="oa-name">Full Legal Name (as on PAN / Aadhaar) <span class="req">*</span></label>
            <input type="text" id="oa-name" class="form-control" value="${escapeHtml(state.fullName)}" placeholder="e.g., Rajesh Suresh Deshmukh">
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-dob">Date of Birth <span class="req">*</span></label>
            <input type="date" id="oa-dob" class="form-control" value="${escapeHtml(state.dob)}">
            ${age !== null && age >= 0 ? `<span class="form-hint">Age: <strong>${age} years</strong>${age >= 60 ? " · Eligible for Senior Citizen +0.50% FD rate!" : age < 18 ? " · Minor applicant (guardian required)." : ""}</span>` : ""}
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-gender">Gender <span class="req">*</span></label>
            <select id="oa-gender" class="form-control">
              <option value="">— Select —</option>
              ${["Male", "Female", "Other", "Prefer not to say"].map((g) => `<option value="${g}" ${state.gender === g ? "selected" : ""}>${g}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-marital">Marital Status</label>
            <select id="oa-marital" class="form-control">
              ${["Single", "Married", "Widowed", "Divorced"].map((m) => `<option value="${m}" ${state.maritalStatus === m ? "selected" : ""}>${m}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-nationality">Nationality</label>
            <input type="text" id="oa-nationality" class="form-control" value="${escapeHtml(state.nationality)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-father">Father's / Spouse's / Guardian's Name <span class="req">*</span></label>
            <input type="text" id="oa-father" class="form-control" value="${escapeHtml(state.guardianOrFather)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-mother">Mother's Name <span class="req">*</span></label>
            <input type="text" id="oa-mother" class="form-control" value="${escapeHtml(state.motherName)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-occ">Occupation <span class="req">*</span></label>
            <select id="oa-occ" class="form-control">
              <option value="">— Select Occupation —</option>
              ${["Salaried (Private)", "Salaried (Government)", "Business / Trader", "Self-Employed / Professional", "Agriculture / Farmer", "Student", "Homemaker", "Retired / Pensioner", "Other"].map((o) => `<option value="${o}" ${state.occupation === o ? "selected" : ""}>${o}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-income">Gross Annual Income Slab <span class="req">*</span></label>
            <select id="oa-income" class="form-control">
              <option value="">— Select Income Range —</option>
              ${["Below ₹1 Lakh", "₹1 Lakh – ₹5 Lakh", "₹5 Lakh – ₹10 Lakh", "₹10 Lakh – ₹25 Lakh", "₹25 Lakh – ₹1 Crore", "Above ₹1 Crore"].map((i) => `<option value="${i}" ${state.annualIncome === i ? "selected" : ""}>${i}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-edu">Educational Qualification</label>
            <select id="oa-edu" class="form-control">
              ${["Below SSC", "SSC / 10th", "HSC / 12th", "Graduate", "Post-Graduate", "Professional (CA/Dr/Eng/Law)", "Other"].map((e) => `<option value="${e}" ${state.education === e ? "selected" : ""}>${e}</option>`).join("")}
            </select>
          </div>
        </div>
      `;
    } else if (state.step === 2) {
      bodyHtml = `
        <h3 class="mt-0">Step 3: KYC Identifiers, Verification &amp; Address</h3>
        <p class="text-muted mb-3">PAN &amp; Aadhaar are encrypted at rest with <strong>AES-256-GCM</strong> and masked in all receipts and status lookups.</p>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="oa-pan">PAN Number <span class="req">*</span></label>
            <input type="text" id="oa-pan" class="form-control tabular" maxlength="10" style="text-transform:uppercase;" value="${escapeHtml(state.pan)}" placeholder="ABCDE1234F">
            <span class="form-hint">Format: 5 letters, 4 digits, 1 letter (linked to Aadhaar u/s 139AA)</span>
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-aadhaar">Aadhaar Number (12 digits) <span class="req">*</span></label>
            <input type="text" id="oa-aadhaar" class="form-control tabular" maxlength="14" value="${escapeHtml(state.aadhaar)}" placeholder="12-digit UIDAI number">
            <span class="form-hint">Validated via real UIDAI Verhoeff mathematical checksum</span>
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-mobile">Mobile Number (for OTP &amp; Alerts) <span class="req">*</span></label>
            <div style="display:flex; gap:8px;">
              <input type="tel" id="oa-mobile" class="form-control tabular" maxlength="10" value="${escapeHtml(state.mobile)}" placeholder="10-digit Indian mobile" ${state.otpVerified ? "disabled" : ""}>
              <button type="button" class="btn ${state.otpVerified ? "btn-emerald" : "btn-outline"}" id="oa-send-otp">${state.otpVerified ? "Verified ✓" : state.otpSent ? "Resend OTP" : "Send OTP"}</button>
            </div>
            <span class="form-hint">Sandbox mode generates a local demo OTP (connect SMS gateway in production).</span>
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-email">Email Address <span class="req">*</span></label>
            <input type="email" id="oa-email" class="form-control" value="${escapeHtml(state.email)}" placeholder="name@example.com">
          </div>
          ${state.otpSent && !state.otpVerified ? `
            <div class="form-group full">
              <div class="alert-box alert-warn" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <span>Demo OTP sent for sandbox testing: <strong class="tabular">${escapeHtml(state.generatedOtp)}</strong></span>
                <div style="display:flex; gap:8px; align-items:center;">
                  <input type="text" id="oa-otp-in" class="form-control tabular" maxlength="6" style="width:130px;" value="${escapeHtml(state.otpInput)}" placeholder="Enter 6-digit OTP">
                  <button type="button" class="btn btn-primary btn-sm" id="oa-verify-otp">Verify OTP</button>
                </div>
              </div>
            </div>
          ` : ""}
        </div>

        <h4 class="mt-4 mb-2" style="color:var(--navy-900);">Current / Communication Address</h4>
        <div class="form-grid">
          <div class="form-group full">
            <label class="form-label" for="ca-l1">House / Flat No., Building &amp; Street <span class="req">*</span></label>
            <input type="text" id="ca-l1" class="form-control" value="${escapeHtml(state.currentAddress.line1)}">
          </div>
          <div class="form-group full">
            <label class="form-label" for="ca-l2">Landmark / Area (Optional)</label>
            <input type="text" id="ca-l2" class="form-control" value="${escapeHtml(state.currentAddress.line2)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ca-city">City / Town <span class="req">*</span></label>
            <input type="text" id="ca-city" class="form-control" value="${escapeHtml(state.currentAddress.city)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ca-dist">District</label>
            <input type="text" id="ca-dist" class="form-control" value="${escapeHtml(state.currentAddress.district)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ca-state">State <span class="req">*</span></label>
            <input type="text" id="ca-state" class="form-control" value="${escapeHtml(state.currentAddress.state)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ca-pin">Pincode (6 digits) <span class="req">*</span></label>
            <input type="text" id="ca-pin" class="form-control tabular" maxlength="6" value="${escapeHtml(state.currentAddress.pincode)}">
          </div>
        </div>

        <label class="check-row mt-3">
          <input type="checkbox" id="oa-same-addr" ${state.sameAsCurrent ? "checked" : ""}>
          <span>Permanent address is the same as current address</span>
        </label>

        ${!state.sameAsCurrent ? `
          <h4 class="mt-4 mb-2" style="color:var(--navy-900);">Permanent Address</h4>
          <div class="form-grid">
            <div class="form-group full">
              <label class="form-label" for="pa-l1">Street / House Address <span class="req">*</span></label>
              <input type="text" id="pa-l1" class="form-control" value="${escapeHtml(state.permanentAddress.line1)}">
            </div>
            <div class="form-group">
              <label class="form-label" for="pa-city">City / Town <span class="req">*</span></label>
              <input type="text" id="pa-city" class="form-control" value="${escapeHtml(state.permanentAddress.city)}">
            </div>
            <div class="form-group">
              <label class="form-label" for="pa-state">State <span class="req">*</span></label>
              <input type="text" id="pa-state" class="form-control" value="${escapeHtml(state.permanentAddress.state)}">
            </div>
            <div class="form-group">
              <label class="form-label" for="pa-pin">Pincode <span class="req">*</span></label>
              <input type="text" id="pa-pin" class="form-control tabular" maxlength="6" value="${escapeHtml(state.permanentAddress.pincode)}">
            </div>
          </div>
        ` : ""}
      `;
    } else if (state.step === 3) {
      const totalNomPct = state.nominees.reduce((acc, n) => acc + Number(n.percentage || 0), 0);
      bodyHtml = `
        <h3 class="mt-0">Step 4: Mode of Operation, Nominees &amp; Banking Services</h3>
        <div class="form-grid mb-4">
          <div class="form-group">
            <label class="form-label" for="oa-mode">Mode of Operation</label>
            <select id="oa-mode" class="form-control">
              ${["Single", "Either or Survivor", "Former or Survivor", "Jointly", "Minor under Guardian"].map((m) => `<option value="${m}" ${state.modeOfOperation === m ? "selected" : ""}>${m}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="oa-init-dep">Intended Initial Deposit (₹)</label>
            <input type="number" id="oa-init-dep" class="form-control tabular" min="0" max="100000000" step="500" value="${state.initialDeposit}">
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <h4 style="margin:0; color:var(--navy-900);">Nomination (RBI Strongly Recommended)</h4>
          <span class="pill ${state.nomineeOptOut || Math.round(totalNomPct) === 100 ? "pill-emerald" : "pill-amber"}">
            ${state.nomineeOptOut ? "Opted Out" : `Total Share: ${totalNomPct}%`}
          </span>
        </div>

        <label class="check-row mb-3">
          <input type="checkbox" id="oa-nom-optout" ${state.nomineeOptOut ? "checked" : ""}>
          <span>I do not wish to nominate anyone at this moment (I understand nomination can be added later at my branch).</span>
        </label>

        ${!state.nomineeOptOut ? `
          <div id="nominees-list">
            ${state.nominees.map((n, idx) => {
              const isMinor = n.dob && calculateAge(n.dob) < 18 && calculateAge(n.dob) >= 0;
              return `
                <div class="nominee-box" data-nom-idx="${idx}">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <strong>Nominee ${idx + 1}</strong>
                    ${state.nominees.length > 1 ? `<button type="button" class="btn btn-outline btn-sm" data-rm-nom="${idx}">Remove</button>` : ""}
                  </div>
                  <div class="form-grid-3">
                    <div class="form-group">
                      <label class="form-label">Full Name <span class="req">*</span></label>
                      <input type="text" class="form-control" data-nom-field="name" data-idx="${idx}" value="${escapeHtml(n.name)}">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Relationship <span class="req">*</span></label>
                      <select class="form-control" data-nom-field="relationship" data-idx="${idx}">
                        ${["Spouse", "Father", "Mother", "Son", "Daughter", "Brother", "Sister", "Other"].map((r) => `<option value="${r}" ${n.relationship === r ? "selected" : ""}>${r}</option>`).join("")}
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Date of Birth <span class="req">*</span></label>
                      <input type="date" class="form-control" data-nom-field="dob" data-idx="${idx}" value="${escapeHtml(n.dob)}">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Share (%) <span class="req">*</span></label>
                      <input type="number" class="form-control tabular" min="1" max="100" data-nom-field="percentage" data-idx="${idx}" value="${escapeHtml(n.percentage)}">
                    </div>
                    ${isMinor ? `
                      <div class="form-group" style="grid-column: span 2;">
                        <label class="form-label">Guardian Name (Required for minor nominee) <span class="req">*</span></label>
                        <input type="text" class="form-control" data-nom-field="guardianName" data-idx="${idx}" value="${escapeHtml(n.guardianName)}">
                      </div>
                    ` : ""}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          ${state.nominees.length < 4 ? `<button type="button" class="btn btn-outline btn-sm mb-4" id="oa-add-nom">+ Add Another Nominee</button>` : ""}
        ` : ""}

        <h4 class="mt-3 mb-2" style="color:var(--navy-900);">Select Banking &amp; Digital Services</h4>
        <div class="service-toggle-grid">
          ${[
            ["debitCard", "ATM / RuPay Debit Card", "Branch/ATM & POS access"],
            ["internetBanking", "Internet Banking", "netbanking.akolajanata.bank.in"],
            ["mobileBanking", "PayJan Mobile Banking", "24×7 IMPS & NEFT app"],
            ["smsAlerts", "SMS Alerts", "Transaction & pull alerts"],
            ["eStatement", "Email E-Statements", "Paperless monthly statement"],
            ["chequeBook", "Cheque Book", "First 50 leaves/month free (SB)"]
          ].map(([k, title, sub]) => `
            <label class="service-toggle">
              <input type="checkbox" data-svc="${k}" ${state.services[k] ? "checked" : ""}>
              <div>
                <div style="font-weight:700; font-size:0.88rem; color:var(--navy-900);">${escapeHtml(title)}</div>
                <div style="font-size:0.75rem; color:var(--ink-muted);">${escapeHtml(sub)}</div>
              </div>
            </label>
          `).join("")}
        </div>
      `;
    } else if (state.step === 4) {
      bodyHtml = `
        <h3 class="mt-0">Step 5: KYC Document Uploads &amp; Declarations</h3>
        <p class="text-muted mb-3">Uploaded files undergo strict extension, size (≤ 2 MB), and server-side <strong>magic-byte signature</strong> verification before being stored securely outside the public web root.</p>
        <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:24px;">
          ${DOC_SLOTS.map((slot) => {
            const uploaded = state.documents[slot.key];
            return `
              <div class="upload-slot ${uploaded ? "has-file" : ""}">
                <div>
                  <strong style="color:var(--navy-900);">${escapeHtml(slot.label)}</strong>
                  <div style="font-size:0.78rem; color:var(--ink-muted);">${uploaded ? `✓ Ready: ${escapeHtml(uploaded.fileName)} (${Math.round(uploaded.size / 1024)} KB)` : escapeHtml(slot.hint)}</div>
                </div>
                <div style="display:flex; gap:8px; align-items:center;">
                  <input type="file" accept=".pdf,.jpg,.jpeg,.png" data-doc="${slot.key}" aria-label="Upload ${escapeHtml(slot.label)}">
                  ${uploaded ? `<button type="button" class="btn btn-outline btn-sm" data-rm-doc="${slot.key}">Clear</button>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <h4 class="mb-2" style="color:var(--navy-900);">Regulatory &amp; FATCA / KYC Declarations</h4>
        <div style="display:flex; flex-direction:column; gap:12px;">
          <label class="check-row">
            <input type="checkbox" id="decl-tax" ${state.declarations.indianTaxResident ? "checked" : ""}>
            <span><strong>Indian Tax Residency / FATCA-CRS:</strong> I declare that I am a tax resident of India only and have no foreign tax residency obligations. <span class="req">*</span></span>
          </label>
          <label class="check-row">
            <input type="checkbox" id="decl-pep" ${state.declarations.isPep ? "checked" : ""}>
            <span><strong>PEP Declaration (Optional):</strong> Check only if you are a Politically Exposed Person or related to one.</span>
          </label>
          <label class="check-row">
            <input type="checkbox" id="decl-kyc" ${state.declarations.kycConsent ? "checked" : ""}>
            <span><strong>KYC &amp; PMLA Consent:</strong> I authorize Akola Janata Bank to verify my KYC details (PAN/Aadhaar/CKYC) in accordance with RBI Master Directions and PMLA 2002. <span class="req">*</span></span>
          </label>
          <label class="check-row">
            <input type="checkbox" id="decl-terms" ${state.declarations.termsAccepted ? "checked" : ""}>
            <span><strong>Terms &amp; Privacy Acceptance:</strong> I confirm all submitted details are true and accept the Bank's <a href="#/privacy" target="_blank">Privacy Policy</a> and Customer Relations Policy. <span class="req">*</span></span>
          </label>
        </div>
      `;
    } else if (state.step === 5) {
      const uploadedList = Object.values(state.documents);
      const enabledSvc = Object.entries(state.services).filter(([, v]) => v).map(([k]) => k).join(", ") || "None";
      bodyHtml = `
        <h3 class="mt-0">Step 6: Review Your Application &amp; Submit</h3>
        <p class="text-muted mb-3">Verify every detail below before submitting. Sensitive identifiers are masked and encrypted upon submission.</p>

        <div class="card" style="background:var(--surface-alt);">
          <dl class="review-dl">
            <div><dt>Account Type</dt><dd>${escapeHtml(acctType.name)}</dd></div>
            <div><dt>Home Branch</dt><dd>${escapeHtml(branch.name)}, ${escapeHtml(branch.district)} (${escapeHtml(branch.pincode)})</dd></div>
            <div><dt>Full Legal Name</dt><dd>${escapeHtml(state.fullName)}</dd></div>
            <div><dt>DOB / Gender</dt><dd>${escapeHtml(state.dob)} · ${escapeHtml(state.gender)}</dd></div>
            <div><dt>Father/Spouse/Guardian</dt><dd>${escapeHtml(state.guardianOrFather)}</dd></div>
            <div><dt>Mother's Name</dt><dd>${escapeHtml(state.motherName)}</dd></div>
            <div><dt>Occupation / Income</dt><dd>${escapeHtml(state.occupation)} · ${escapeHtml(state.annualIncome)}</dd></div>
            <div><dt>PAN / Aadhaar (Masked)</dt><dd class="tabular">${escapeHtml(maskPAN(state.pan))} · ${escapeHtml(maskAadhaar(state.aadhaar))}</dd></div>
            <div><dt>Mobile / Email</dt><dd class="tabular">${escapeHtml(state.mobile)} (Verified ✓) · ${escapeHtml(state.email)}</dd></div>
            <div><dt>Mode / Initial Deposit</dt><dd>${escapeHtml(state.modeOfOperation)} · ${formatINR(state.initialDeposit)}</dd></div>
            <div style="grid-column:1/-1;"><dt>Current Address</dt><dd>${escapeHtml(`${state.currentAddress.line1}, ${state.currentAddress.line2 ? state.currentAddress.line2 + ", " : ""}${state.currentAddress.city}, ${state.currentAddress.state} - ${state.currentAddress.pincode}`)}</dd></div>
            <div><dt>Nominees</dt><dd>${state.nomineeOptOut ? "Opted Out" : state.nominees.map((n) => `${escapeHtml(n.name)} (${escapeHtml(n.relationship)}, ${n.percentage}%)`).join("; ")}</dd></div>
            <div><dt>Documents Attached</dt><dd>${uploadedList.length} file(s)</dd></div>
            <div style="grid-column:1/-1;"><dt>Digital &amp; Card Services</dt><dd>${escapeHtml(enabledSvc)}</dd></div>
          </dl>
        </div>
        <div id="oa-submit-error" class="mt-3"></div>
      `;
    }

    panel.innerHTML = `
      ${stepperHtml}
      <div class="card">
        <div id="oa-step-error"></div>
        ${bodyHtml}
        <div class="wizard-actions">
          <button type="button" class="btn btn-outline" id="oa-prev" ${state.step === 0 ? "disabled" : ""}>← Previous</button>
          <span class="text-muted" style="font-size:0.84rem;">Step ${state.step + 1} of ${STEPS.length}</span>
          ${state.step < 5
            ? `<button type="button" class="btn btn-primary" id="oa-next">Save &amp; Continue →</button>`
            : `<button type="button" class="btn btn-gold btn-lg" id="oa-submit">Submit Application Securely ✓</button>`}
        </div>
      </div>
    `;

    bindStepEvents();
  };

  const showErr = (msg) => {
    const el = panel.querySelector("#oa-step-error");
    if (el) el.innerHTML = `<div class="alert-box alert-error mb-3">${escapeHtml(msg)}</div>`;
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const bindStepEvents = () => {
    // Jump on done steps
    panel.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.jump);
        if (target <= state.step) { state.step = target; renderWizard(); }
      });
    });

    if (state.step === 0) {
      panel.querySelectorAll("[data-acct]").forEach((c) => c.addEventListener("click", () => {
        state.accountType = c.dataset.acct;
        if (state.accountType === "SAVINGS_MINOR") state.modeOfOperation = "Minor under Guardian";
        renderWizard();
      }));
      panel.querySelector("#oa-branch")?.addEventListener("change", (e) => {
        state.branchId = Number(e.target.value);
        renderWizard();
      });
    }

    if (state.step === 1) {
      const bind = (id, key) => panel.querySelector(id)?.addEventListener("input", (e) => { state[key] = e.target.value; });
      bind("#oa-name", "fullName");
      panel.querySelector("#oa-dob")?.addEventListener("change", (e) => { state.dob = e.target.value; renderWizard(); });
      bind("#oa-gender", "gender");
      bind("#oa-marital", "maritalStatus");
      bind("#oa-nationality", "nationality");
      bind("#oa-father", "guardianOrFather");
      bind("#oa-mother", "motherName");
      bind("#oa-occ", "occupation");
      bind("#oa-income", "annualIncome");
      bind("#oa-edu", "education");
    }

    if (state.step === 2) {
      panel.querySelector("#oa-pan")?.addEventListener("input", (e) => { state.pan = e.target.value.toUpperCase(); });
      panel.querySelector("#oa-aadhaar")?.addEventListener("input", (e) => { state.aadhaar = e.target.value.replace(/[^\d\s]/g, ""); });
      panel.querySelector("#oa-mobile")?.addEventListener("input", (e) => { state.mobile = e.target.value.replace(/\D/g, ""); });
      panel.querySelector("#oa-email")?.addEventListener("input", (e) => { state.email = e.target.value; });

      panel.querySelector("#oa-send-otp")?.addEventListener("click", () => {
        if (!isValidMobile(state.mobile)) return showErr("Enter a valid 10-digit Indian mobile number first.");
        const arr = new Uint32Array(1);
        crypto.getRandomValues(arr);
        state.generatedOtp = String(100000 + (arr[0] % 900000));
        state.otpSent = true;
        state.otpInput = "";
        showToast(`Sandbox OTP generated: ${state.generatedOtp}`, "info");
        renderWizard();
      });

      panel.querySelector("#oa-otp-in")?.addEventListener("input", (e) => { state.otpInput = e.target.value.replace(/\D/g, ""); });
      panel.querySelector("#oa-verify-otp")?.addEventListener("click", () => {
        if (state.otpInput === state.generatedOtp && state.generatedOtp.length === 6) {
          state.otpVerified = true;
          showToast("Mobile number verified!", "success");
          renderWizard();
        } else {
          showErr("OTP mismatch. Enter the 6-digit demo OTP shown in the yellow box.");
        }
      });

      const bindAddr = (sel, target, key) => panel.querySelector(sel)?.addEventListener("input", (e) => { target[key] = e.target.value; });
      bindAddr("#ca-l1", state.currentAddress, "line1");
      bindAddr("#ca-l2", state.currentAddress, "line2");
      bindAddr("#ca-city", state.currentAddress, "city");
      bindAddr("#ca-dist", state.currentAddress, "district");
      bindAddr("#ca-state", state.currentAddress, "state");
      bindAddr("#ca-pin", state.currentAddress, "pincode");
      panel.querySelector("#oa-same-addr")?.addEventListener("change", (e) => { state.sameAsCurrent = e.target.checked; renderWizard(); });
      bindAddr("#pa-l1", state.permanentAddress, "line1");
      bindAddr("#pa-city", state.permanentAddress, "city");
      bindAddr("#pa-state", state.permanentAddress, "state");
      bindAddr("#pa-pin", state.permanentAddress, "pincode");
    }

    if (state.step === 3) {
      panel.querySelector("#oa-mode")?.addEventListener("change", (e) => { state.modeOfOperation = e.target.value; });
      panel.querySelector("#oa-init-dep")?.addEventListener("input", (e) => { state.initialDeposit = Number(e.target.value || 0); });
      panel.querySelector("#oa-nom-optout")?.addEventListener("change", (e) => { state.nomineeOptOut = e.target.checked; renderWizard(); });
      panel.querySelectorAll("[data-nom-field]").forEach((el) => {
        el.addEventListener("input", () => {
          const i = Number(el.dataset.idx);
          const field = el.dataset.nomField;
          state.nominees[i][field] = field === "percentage" ? Number(el.value || 0) : el.value;
          if (field === "dob") renderWizard();
        });
      });
      panel.querySelectorAll("[data-rm-nom]").forEach((btn) => btn.addEventListener("click", () => {
        state.nominees.splice(Number(btn.dataset.rmNom), 1);
        renderWizard();
      }));
      panel.querySelector("#oa-add-nom")?.addEventListener("click", () => {
        state.nominees.push({ name: "", relationship: "Son", dob: "", percentage: 0, guardianName: "" });
        renderWizard();
      });
      panel.querySelectorAll("[data-svc]").forEach((cb) => cb.addEventListener("change", () => {
        state.services[cb.dataset.svc] = cb.checked;
      }));
    }

    if (state.step === 4) {
      panel.querySelectorAll("[data-doc]").forEach((inp) => {
        inp.addEventListener("change", async () => {
          const file = inp.files?.[0];
          if (!file) return;
          if (file.size > 2 * 1024 * 1024) {
            showErr(`File "${file.name}" exceeds 2 MB limit.`);
            inp.value = "";
            return;
          }
          try {
            const dataBase64 = await readFileAsBase64(file);
            state.documents[inp.dataset.doc] = { docType: inp.dataset.doc, fileName: file.name, size: file.size, dataBase64 };
            renderWizard();
          } catch (err) {
            showErr(err.message);
          }
        });
      });
      panel.querySelectorAll("[data-rm-doc]").forEach((btn) => btn.addEventListener("click", () => {
        delete state.documents[btn.dataset.rmDoc];
        renderWizard();
      }));
      panel.querySelector("#decl-tax")?.addEventListener("change", (e) => { state.declarations.indianTaxResident = e.target.checked; });
      panel.querySelector("#decl-pep")?.addEventListener("change", (e) => { state.declarations.isPep = e.target.checked; });
      panel.querySelector("#decl-kyc")?.addEventListener("change", (e) => { state.declarations.kycConsent = e.target.checked; });
      panel.querySelector("#decl-terms")?.addEventListener("change", (e) => { state.declarations.termsAccepted = e.target.checked; });
    }

    panel.querySelector("#oa-prev")?.addEventListener("click", () => {
      if (state.step > 0) { state.step--; renderWizard(); window.scrollTo({ top: 180, behavior: "smooth" }); }
    });
    panel.querySelector("#oa-next")?.addEventListener("click", () => {
      const err = validateStep(state.step);
      if (err) return showErr(err);
      state.step++;
      renderWizard();
      window.scrollTo({ top: 180, behavior: "smooth" });
    });
    panel.querySelector("#oa-submit")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = "Submitting Securely…";
      const errEl = panel.querySelector("#oa-submit-error");
      if (errEl) errEl.innerHTML = "";
      try {
        const res = await apiPost("/api/accounts/open", {
          accountType: state.accountType,
          branchId: state.branchId,
          fullName: state.fullName,
          dob: state.dob,
          gender: state.gender,
          maritalStatus: state.maritalStatus,
          guardianOrFather: state.guardianOrFather,
          motherName: state.motherName,
          occupation: state.occupation,
          annualIncome: state.annualIncome,
          education: state.education,
          nationality: state.nationality,
          pan: state.pan,
          aadhaar: state.aadhaar,
          mobile: state.mobile,
          otpVerified: state.otpVerified,
          email: state.email,
          currentAddress: state.currentAddress,
          sameAsCurrent: state.sameAsCurrent,
          permanentAddress: state.permanentAddress,
          modeOfOperation: state.modeOfOperation,
          nomineeOptOut: state.nomineeOptOut,
          nominees: state.nominees,
          initialDeposit: state.initialDeposit,
          services: state.services,
          declarations: state.declarations,
          documents: Object.values(state.documents)
        });
        state.receipt = res;
        showToast(`Application ${res.refNo} submitted!`, "success");
        renderWizard();
        window.scrollTo({ top: 120, behavior: "smooth" });
      } catch (err) {
        if (errEl) errEl.innerHTML = `<div class="alert-box alert-error">${escapeHtml(err.message)}</div>`;
        btn.disabled = false;
        btn.textContent = "Submit Application Securely ✓";
      }
    });
  };

  const drawTab = () => (activeTab === "track" ? renderTrackTab() : renderWizard());
  drawTab();

  container.querySelectorAll("#oa-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      container.querySelectorAll("#oa-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      drawTab();
    });
  });
}
