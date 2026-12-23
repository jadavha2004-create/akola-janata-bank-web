import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { BANK_DATA } from "./data/bank-data.mjs";
import { stmts } from "./lib/db.mjs";
import {
  RateLimiter,
  SessionStore,
  applySecurityHeaders,
  calculateAge,
  encryptPII,
  generateReference,
  isValidAadhaar,
  isValidEmail,
  isValidMobile,
  isValidPAN,
  isValidPincode,
  maskAadhaar,
  maskPAN,
  parseCookies,
  sanitizeText,
  verifyFileMagicBytes
} from "./lib/security.mjs";

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || (process.env.RENDER ? "0.0.0.0" : "127.0.0.1");
const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const UPLOADS_DIR = path.resolve(process.cwd(), "uploads");
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};

const sessions = new SessionStore();
const limiter = new RateLimiter();
const MAX_JSON_BYTES = 12 * 1024 * 1024; // allows base64 KYC doc metadata payloads (strictly validated per file <= 2 MB)
const ALLOWED_UPLOAD_EXT = new Set([".pdf", ".jpg", ".jpeg", ".png"]);
const MAX_FILE_BYTES = 2 * 1024 * 1024;

function hashIp(ip) {
  return crypto.createHash("sha256").update(String(ip || "local")).digest("hex").slice(0, 16);
}

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 100 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error("Payload too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          return reject(Object.assign(new Error("Invalid JSON body"), { status: 400 }));
        }
        resolve(parsed);
      } catch {
        reject(Object.assign(new Error("Malformed JSON"), { status: 400 }));
      }
    });
    req.on("error", () => reject(Object.assign(new Error("Request read error"), { status: 400 })));
  });
}

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return req.socket.remoteAddress || "unknown";
}

function setSessionCookie(res, sid) {
  const attrs = [`ajccb_sid=${encodeURIComponent(sid)}`, "Path=/", "HttpOnly", "SameSite=Strict", "Max-Age=7200"];
  if (process.env.SECURE_COOKIES === "true") attrs.push("Secure");
  res.setHeader("Set-Cookie", attrs.join("; "));
}

function requireCsrf(req, res) {
  const cookies = parseCookies(req.headers.cookie);
  const sid = cookies.ajccb_sid;
  const headerToken = req.headers["x-csrf-token"];
  if (!sessions.verifyCsrf(sid, headerToken)) {
    sendJson(res, 403, { error: "Invalid or missing security token (CSRF). Please refresh and try again." });
    return false;
  }
  return true;
}

function checkRate(req, res, bucket, limit, windowMs = 60_000) {
  const result = limiter.check(`${bucket}:${getClientIp(req)}`, limit, windowMs);
  if (!result.allowed) {
    res.setHeader("Retry-After", String(result.retryAfterSec));
    sendJson(res, 429, { error: `Too many requests. Please wait ${result.retryAfterSec}s before retrying.` });
    return false;
  }
  return true;
}

function routeEscalation(category) {
  const c = String(category || "").toUpperCase();
  if (c.includes("DEBIT CARD") || c.includes("E-COM")) {
    return { email: "atmsupport@akolajanata.bank.in", phone: "9922960103", sla: "Immediate card-freeze desk. Shadow reversal within 10 working days for unauthorized transactions." };
  }
  if (c.includes("INTERNET BANKING")) {
    return { email: "ib@akolajanata.bank.in", phone: "9922962763", sla: "Priority digital access desk. Contact 18002333400 immediately for urgent account lock." };
  }
  if (c.includes("MOBILE BANKING") || c.includes("IMPS") || c.includes("BENEFICIARY")) {
    return { email: "mobilesupport@akolajanata.bank.in", phone: "0724-2430012 Ext 659", sla: "PayJan/IMPS support desk. Standard investigation completed within 90 days max." };
  }
  if (c.includes("UPI")) {
    return { email: "upi@akolajanata.bank.in", phone: "0724-2430012 Ext 616", sla: "UPI dispute desk. Share UTR reference for faster reconciliation." };
  }
  return { email: "mainbranch@akolajanata.bank.in", phone: "18002333400", sla: "Registered with Customer Grievance Redressal Desk." };
}

function maskAccountNumber(acc) {
  const clean = String(acc || "").replace(/\s+/g, "");
  if (clean.length <= 4) return "XXXX";
  return `${"X".repeat(Math.min(10, clean.length - 4))}${clean.slice(-4)}`;
}

function validateAddress(addr, label) {
  const line1 = sanitizeText(addr?.line1, 160);
  const city = sanitizeText(addr?.city, 80);
  const state = sanitizeText(addr?.state, 80);
  const pincode = sanitizeText(addr?.pincode, 10);
  if (line1.length < 5) return { error: `${label}: street/house address is required (min 5 chars).` };
  if (city.length < 2) return { error: `${label}: city/town is required.` };
  if (state.length < 2) return { error: `${label}: state is required.` };
  if (!isValidPincode(pincode)) return { error: `${label}: valid 6-digit Indian pincode is required.` };
  return { value: { line1, line2: sanitizeText(addr?.line2, 160), city, district: sanitizeText(addr?.district, 80), state, pincode } };
}

function saveUploadedDocuments(documents, refNo) {
  if (!Array.isArray(documents)) return { value: [] };
  const saved = [];
  const allowedDocTypes = new Set(["pan", "aadhaarFront", "aadhaarBack", "photo", "signature", "addressProof"]);
  for (const doc of documents.slice(0, 6)) {
    const docType = sanitizeText(doc?.docType, 30);
    if (!allowedDocTypes.has(docType)) continue;
    const origName = sanitizeText(doc?.fileName, 120).replace(/[^a-zA-Z0-9._-]/g, "_");
    const ext = path.extname(origName).toLowerCase();
    if (!ALLOWED_UPLOAD_EXT.has(ext)) {
      return { error: `Unsupported file type for ${docType}. Only PDF, JPG, JPEG, or PNG allowed.` };
    }
    const base64 = String(doc?.dataBase64 || "");
    if (!base64) continue;
    const commaIdx = base64.indexOf(",");
    const rawB64 = commaIdx >= 0 ? base64.slice(commaIdx + 1) : base64;
    let buf;
    try {
      buf = Buffer.from(rawB64, "base64");
    } catch {
      return { error: `Corrupt file data for ${docType}.` };
    }
    if (buf.length === 0 || buf.length > MAX_FILE_BYTES) {
      return { error: `File ${origName} exceeds 2 MB limit.` };
    }
    if (!verifyFileMagicBytes(buf, ext)) {
      return { error: `File ${origName} failed content signature verification (invalid ${ext} file).` };
    }
    const storedName = `${refNo}_${docType}_${crypto.randomUUID()}${ext}`;
    const dest = path.resolve(UPLOADS_DIR, storedName);
    if (!dest.startsWith(UPLOADS_DIR + path.sep)) {
      return { error: "Invalid upload destination." };
    }
    fs.writeFileSync(dest, buf, { mode: 0o600 });
    saved.push({
      docType,
      originalName: origName,
      sizeBytes: buf.length,
      sha256: crypto.createHash("sha256").update(buf).digest("hex").slice(0, 16),
      verifiedType: ext.slice(1).toUpperCase()
    });
  }
  return { value: saved };
}

async function handleApi(req, res, urlObj) {
  const { pathname } = urlObj;
  const method = req.method || "GET";

  // CSRF token endpoint
  if (method === "GET" && pathname === "/api/security/csrf") {
    const cookies = parseCookies(req.headers.cookie);
    const session = sessions.getOrCreate(cookies.ajccb_sid);
    setSessionCookie(res, session.sid);
    return sendJson(res, 200, { csrfToken: session.csrfToken });
  }

  // Public health check
  if (method === "GET" && pathname === "/api/health") {
    const counts = stmts.countStats.get();
    return sendJson(res, 200, {
      status: "ok",
      bank: BANK_DATA.identity.shortName,
      domain: BANK_DATA.identity.website,
      records: counts,
      timestamp: new Date().toISOString()
    });
  }

  // Full structured dataset endpoint
  if (method === "GET" && pathname === "/api/data") {
    return sendJson(res, 200, BANK_DATA);
  }

  // Branches endpoint with optional filtering
  if (method === "GET" && pathname === "/api/branches") {
    const q = sanitizeText(urlObj.searchParams.get("q") || "", 80).toLowerCase();
    const state = sanitizeText(urlObj.searchParams.get("state") || "", 50).toLowerCase();
    const district = sanitizeText(urlObj.searchParams.get("district") || "", 50).toLowerCase();
    const filtered = BANK_DATA.branches.filter((b) => {
      if (state && b.state.toLowerCase() !== state) return false;
      if (district && b.district.toLowerCase() !== district) return false;
      if (q) {
        const hay = `${b.name} ${b.district} ${b.state} ${b.address} ${b.pincode} ${b.phone} ${b.email}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return sendJson(res, 200, { count: filtered.length, branches: filtered });
  }

  // Open Account submission
  if (method === "POST" && pathname === "/api/accounts/open") {
    if (!checkRate(req, res, "account_open", 10, 60_000)) return;
    if (!requireCsrf(req, res)) return;
    const body = await readJsonBody(req, MAX_JSON_BYTES);

    const accountTypeObj = BANK_DATA.accountTypes.find((t) => t.id === body.accountType);
    if (!accountTypeObj) return sendJson(res, 400, { error: "Please select a valid account type." });

    const branchObj = BANK_DATA.branches.find((b) => b.id === Number(body.branchId));
    if (!branchObj) return sendJson(res, 400, { error: "Please select a valid home branch." });

    const fullName = sanitizeText(body.fullName, 120);
    if (fullName.length < 3) return sendJson(res, 400, { error: "Full legal name is required (min 3 characters)." });

    const dob = sanitizeText(body.dob, 12);
    const age = calculateAge(dob);
    if (age < 0 || age > 120) return sendJson(res, 400, { error: "Valid date of birth is required." });
    if (accountTypeObj.id === "SAVINGS_MINOR" && age >= 18) {
      return sendJson(res, 400, { error: "Minor Savings Account is only eligible for applicants below 18 years." });
    }
    if (accountTypeObj.id !== "SAVINGS_MINOR" && accountTypeObj.minAge >= 18 && age < 18) {
      return sendJson(res, 400, { error: "Applicant must be at least 18 years old for this account type (use Minor Savings Account)." });
    }
    if (accountTypeObj.id === "SAVINGS_SENIOR" && age < 60) {
      return sendJson(res, 400, { error: "Senior Citizen Savings Account requires age 60 or above." });
    }

    const allowedGender = new Set(["Male", "Female", "Other", "Prefer not to say"]);
    const gender = allowedGender.has(body.gender) ? body.gender : "";
    if (!gender) return sendJson(res, 400, { error: "Please select gender." });

    const allowedMarital = new Set(["Single", "Married", "Widowed", "Divorced"]);
    const maritalStatus = allowedMarital.has(body.maritalStatus) ? body.maritalStatus : "Single";

    const guardianOrFather = sanitizeText(body.guardianOrFather, 120);
    const motherName = sanitizeText(body.motherName, 120);
    if (guardianOrFather.length < 2) return sendJson(res, 400, { error: "Father's / Spouse's / Guardian's name is required." });
    if (motherName.length < 2) return sendJson(res, 400, { error: "Mother's name is required." });

    const occupation = sanitizeText(body.occupation, 60);
    const annualIncome = sanitizeText(body.annualIncome, 60);
    const education = sanitizeText(body.education, 60);
    const nationality = sanitizeText(body.nationality || "Indian", 40);
    if (!occupation || !annualIncome) return sendJson(res, 400, { error: "Occupation and annual income slab are required." });

    const pan = sanitizeText(body.pan, 12).toUpperCase();
    if (!isValidPAN(pan)) return sendJson(res, 400, { error: "Invalid PAN format. Expected 5 letters, 4 digits, 1 letter (e.g., ABCDE1234F)." });

    const aadhaar = String(body.aadhaar || "").replace(/\s+/g, "");
    if (!isValidAadhaar(aadhaar)) return sendJson(res, 400, { error: "Invalid 12-digit Aadhaar number (failed UIDAI Verhoeff checksum)." });

    const mobile = sanitizeText(body.mobile, 12);
    if (!isValidMobile(mobile)) return sendJson(res, 400, { error: "Valid 10-digit Indian mobile number starting with 6–9 is required." });

    if (body.otpVerified !== true) {
      return sendJson(res, 400, { error: "Please complete mobile verification step before submitting." });
    }

    const email = sanitizeText(body.email, 160).toLowerCase();
    if (!isValidEmail(email)) return sendJson(res, 400, { error: "Valid email address is required." });

    const currAddr = validateAddress(body.currentAddress, "Current address");
    if (currAddr.error) return sendJson(res, 400, { error: currAddr.error });

    const permAddr = body.sameAsCurrent
      ? { value: currAddr.value }
      : validateAddress(body.permanentAddress, "Permanent address");
    if (permAddr.error) return sendJson(res, 400, { error: permAddr.error });

    const allowedModes = new Set(["Single", "Either or Survivor", "Former or Survivor", "Jointly", "Minor under Guardian"]);
    const modeOfOperation = allowedModes.has(body.modeOfOperation) ? body.modeOfOperation : "Single";

    // Nominee validation
    const nominees = [];
    if (body.nomineeOptOut !== true) {
      const rawNominees = Array.isArray(body.nominees) ? body.nominees : [];
      if (!rawNominees.length) return sendJson(res, 400, { error: "Please add at least one nominee or explicitly opt out of nomination." });
      let totalPct = 0;
      for (const n of rawNominees.slice(0, 4)) {
        const name = sanitizeText(n?.name, 120);
        const relationship = sanitizeText(n?.relationship, 40);
        const nDob = sanitizeText(n?.dob, 12);
        const pct = Number(n?.percentage);
        if (name.length < 2 || !relationship || !nDob || !Number.isFinite(pct) || pct <= 0 || pct > 100) {
          return sendJson(res, 400, { error: "Each nominee requires valid name, relationship, DOB, and allocation percentage." });
        }
        const nAge = calculateAge(nDob);
        const guardianName = sanitizeText(n?.guardianName, 120);
        if (nAge < 18 && guardianName.length < 2) {
          return sendJson(res, 400, { error: `Guardian name is required for minor nominee "${name}".` });
        }
        totalPct += pct;
        nominees.push({ name, relationship, dob: nDob, percentage: pct, guardianName: nAge < 18 ? guardianName : "" });
      }
      if (Math.round(totalPct) !== 100) {
        return sendJson(res, 400, { error: `Nominee allocation percentages must sum to 100% (currently ${totalPct}%).` });
      }
    }

    const declarations = body.declarations || {};
    if (!declarations.kycConsent || !declarations.termsAccepted || !declarations.indianTaxResident) {
      return sendJson(res, 400, { error: "Please accept KYC verification, Indian tax residency/FATCA, and bank Terms & Conditions." });
    }

    const initialDeposit = Math.max(0, Math.min(100_000_000, Math.floor(Number(body.initialDeposit || 0))));

    const services = {
      debitCard: Boolean(body.services?.debitCard),
      internetBanking: Boolean(body.services?.internetBanking),
      mobileBanking: Boolean(body.services?.mobileBanking),
      smsAlerts: Boolean(body.services?.smsAlerts),
      eStatement: Boolean(body.services?.eStatement),
      chequeBook: Boolean(body.services?.chequeBook)
    };

    const refNo = generateReference("AJCCB");
    const uploaded = saveUploadedDocuments(body.documents, refNo);
    if (uploaded.error) return sendJson(res, 400, { error: uploaded.error });

    const createdAt = new Date().toISOString();
    const statusNote = `Application received. Visit ${branchObj.name} Branch with original PAN & Aadhaar for in-person KYC verification and account activation.`;

    stmts.insertApplication.run(
      refNo,
      accountTypeObj.id,
      branchObj.id,
      branchObj.name,
      fullName,
      dob,
      gender,
      maritalStatus,
      guardianOrFather,
      motherName,
      occupation,
      annualIncome,
      education,
      nationality,
      encryptPII(pan),
      maskPAN(pan),
      encryptPII(aadhaar),
      maskAadhaar(aadhaar),
      mobile,
      mobile.slice(-4),
      email,
      JSON.stringify(currAddr.value),
      JSON.stringify(permAddr.value),
      modeOfOperation,
      JSON.stringify(nominees),
      JSON.stringify(services),
      initialDeposit,
      JSON.stringify({
        indianTaxResident: Boolean(declarations.indianTaxResident),
        isPep: Boolean(declarations.isPep),
        kycConsent: Boolean(declarations.kycConsent),
        termsAccepted: Boolean(declarations.termsAccepted)
      }),
      JSON.stringify(uploaded.value),
      "SUBMITTED_PENDING_BRANCH_KYC",
      statusNote,
      createdAt
    );

    stmts.insertAudit.run("ACCOUNT_APPLICATION_SUBMITTED", refNo, hashIp(getClientIp(req)), createdAt);

    return sendJson(res, 201, {
      refNo,
      status: "SUBMITTED_PENDING_BRANCH_KYC",
      statusNote,
      createdAt,
      summary: {
        accountType: accountTypeObj.name,
        branch: `${branchObj.name}, ${branchObj.district} (${branchObj.state})`,
        branchPhone: branchObj.phone,
        branchEmail: branchObj.email,
        fullName,
        panMasked: maskPAN(pan),
        aadhaarMasked: maskAadhaar(aadhaar),
        mobileLast4: mobile.slice(-4),
        email,
        modeOfOperation,
        nomineeCount: nominees.length,
        initialDeposit,
        services,
        documentsCount: uploaded.value.length
      }
    });
  }

  // Track account application (requires ref + last 4 digits of mobile to prevent enumeration)
  if (method === "GET" && pathname.startsWith("/api/accounts/status/")) {
    if (!checkRate(req, res, "account_status", 25, 60_000)) return;
    const refNo = sanitizeText(pathname.replace("/api/accounts/status/", ""), 32).toUpperCase();
    const last4 = sanitizeText(urlObj.searchParams.get("mobileLast4") || "", 4);
    if (!/^AJCCB-\d{4}-[0-9A-F]{6}$/.test(refNo) || !/^\d{4}$/.test(last4)) {
      return sendJson(res, 400, { error: "Provide valid Reference No (AJCCB-YYYY-XXXXXX) and last 4 digits of registered mobile." });
    }
    const row = stmts.getApplicationStatus.get(refNo, last4);
    if (!row) return sendJson(res, 404, { error: "No matching application found. Check your Reference ID and mobile digits." });
    const acctObj = BANK_DATA.accountTypes.find((t) => t.id === row.account_type);
    return sendJson(res, 200, {
      refNo: row.ref_no,
      accountType: acctObj?.name || row.account_type,
      branchName: row.branch_name,
      fullName: row.full_name,
      panMasked: row.pan_masked,
      aadhaarMasked: row.aadhaar_masked,
      email: row.email,
      modeOfOperation: row.mode_of_operation,
      services: JSON.parse(row.services_json),
      initialDeposit: row.initial_deposit,
      documents: JSON.parse(row.documents_json),
      status: row.status,
      statusNote: row.status_note,
      createdAt: row.created_at
    });
  }

  // Customer Protect / Grievance complaint submission
  if (method === "POST" && pathname === "/api/complaints") {
    if (!checkRate(req, res, "complaints", 10, 60_000)) return;
    if (!requireCsrf(req, res)) return;
    const body = await readJsonBody(req, 50 * 1024);

    const customerName = sanitizeText(body.customerName, 120);
    const accountNo = sanitizeText(body.accountNo, 30);
    const mobile = sanitizeText(body.mobile, 12);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const category = sanitizeText(body.category, 100);
    const referenceNo = sanitizeText(body.referenceNo, 60);
    const txnDate = sanitizeText(body.txnDate, 12);
    const description = sanitizeText(body.description, 600);

    if (customerName.length < 2) return sendJson(res, 400, { error: "Customer name is required." });
    if (accountNo.replace(/\D/g, "").length < 6) return sendJson(res, 400, { error: "Valid account number is required." });
    if (!isValidMobile(mobile)) return sendJson(res, 400, { error: "Valid 10-digit mobile number is required." });
    if (!isValidEmail(email)) return sendJson(res, 400, { error: "Valid email address is required." });
    if (!BANK_DATA.grievance.complaintCategories.includes(category)) {
      return sendJson(res, 400, { error: "Please select a valid complaint category." });
    }

    const esc = routeEscalation(category);
    const ticketId = generateReference("GRV");
    const createdAt = new Date().toISOString();
    const maskedAcc = maskAccountNumber(accountNo);

    stmts.insertComplaint.run(
      ticketId, customerName, maskedAcc, mobile, mobile.slice(-4), email,
      category, referenceNo, txnDate, description, esc.email, esc.phone, "OPEN", esc.sla, createdAt
    );
    stmts.insertAudit.run("COMPLAINT_SUBMITTED", ticketId, hashIp(getClientIp(req)), createdAt);

    return sendJson(res, 201, {
      ticketId,
      status: "OPEN",
      category,
      accountNoMasked: maskedAcc,
      escalationEmail: esc.email,
      escalationPhone: esc.phone,
      slaNote: esc.sla,
      createdAt
    });
  }

  // Track complaint status
  if (method === "GET" && pathname.startsWith("/api/complaints/status/")) {
    if (!checkRate(req, res, "complaint_status", 25, 60_000)) return;
    const ticketId = sanitizeText(pathname.replace("/api/complaints/status/", ""), 32).toUpperCase();
    const last4 = sanitizeText(urlObj.searchParams.get("mobileLast4") || "", 4);
    if (!/^GRV-\d{4}-[0-9A-F]{6}$/.test(ticketId) || !/^\d{4}$/.test(last4)) {
      return sendJson(res, 400, { error: "Provide valid Ticket ID (GRV-YYYY-XXXXXX) and last 4 digits of mobile." });
    }
    const row = stmts.getComplaintStatus.get(ticketId, last4);
    if (!row) return sendJson(res, 404, { error: "No matching grievance ticket found." });
    return sendJson(res, 200, row);
  }

  // Feedback form submission
  if (method === "POST" && pathname === "/api/feedback") {
    if (!checkRate(req, res, "feedback", 10, 60_000)) return;
    if (!requireCsrf(req, res)) return;
    const body = await readJsonBody(req, 30 * 1024);

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const contactNo = sanitizeText(body.contactNo, 15);
    const message = sanitizeText(body.message, 1500);

    if (name.length < 2) return sendJson(res, 400, { error: "Name is required." });
    if (!isValidEmail(email)) return sendJson(res, 400, { error: "Valid email address is required." });
    if (!isValidMobile(contactNo)) return sendJson(res, 400, { error: "Valid 10-digit contact number is required." });
    if (message.length < 10) return sendJson(res, 400, { error: "Message should be at least 10 characters." });

    const feedbackId = generateReference("FBK");
    const createdAt = new Date().toISOString();
    stmts.insertFeedback.run(feedbackId, name, email, contactNo, message, createdAt);
    stmts.insertAudit.run("FEEDBACK_SUBMITTED", feedbackId, hashIp(getClientIp(req)), createdAt);

    return sendJson(res, 201, { feedbackId, createdAt, message: "Thank you for your feedback. It has been recorded securely." });
  }

  // Positive Pay cheque pre-intimation
  if (method === "POST" && pathname === "/api/positive-pay") {
    if (!checkRate(req, res, "positive_pay", 15, 60_000)) return;
    if (!requireCsrf(req, res)) return;
    const body = await readJsonBody(req, 20 * 1024);

    const accountNo = sanitizeText(body.accountNo, 30);
    const chequeNo = sanitizeText(body.chequeNo, 10);
    const chequeDate = sanitizeText(body.chequeDate, 12);
    const amount = Number(body.amount);
    const payeeName = sanitizeText(body.payeeName, 140);
    const mobile = sanitizeText(body.mobile, 12);

    if (accountNo.replace(/\D/g, "").length < 6) return sendJson(res, 400, { error: "Valid account number is required." });
    if (!/^\d{6}$/.test(chequeNo)) return sendJson(res, 400, { error: "Cheque number must be exactly 6 digits." });
    if (!chequeDate || Number.isNaN(new Date(chequeDate).getTime())) return sendJson(res, 400, { error: "Valid cheque date is required." });
    if (!Number.isFinite(amount) || amount < 1) return sendJson(res, 400, { error: "Valid cheque amount is required." });
    if (payeeName.length < 2) return sendJson(res, 400, { error: "Beneficiary / Payee name is required." });
    if (!isValidMobile(mobile)) return sendJson(res, 400, { error: "Valid 10-digit registered mobile number is required." });

    const ppsRef = generateReference("PPS");
    const createdAt = new Date().toISOString();
    const maskedAcc = maskAccountNumber(accountNo);

    stmts.insertPositivePay.run(ppsRef, maskedAcc, chequeNo, chequeDate, amount, payeeName, mobile.slice(-4), "REGISTERED", createdAt);
    stmts.insertAudit.run("POSITIVE_PAY_REGISTERED", ppsRef, hashIp(getClientIp(req)), createdAt);

    return sendJson(res, 201, {
      ppsRef,
      status: "REGISTERED",
      accountNoMasked: maskedAcc,
      chequeNo,
      chequeDate,
      amount,
      payeeName,
      createdAt,
      note: "Demo confirmation registered locally. For live CTS clearing, confirm via official PayJan / Positive Pay app or home branch."
    });
  }

  return sendJson(res, 404, { error: "API endpoint not found." });
}

function serveStatic(req, res, urlObj) {
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === "/" || !path.extname(reqPath)) {
    reqPath = "/index.html";
  }

  // Block hidden files and path traversal
  const normalized = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, "");
  if (normalized.split(path.sep).some((seg) => seg.startsWith("."))) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Forbidden");
  }

  const filePath = path.resolve(PUBLIC_DIR, `.${normalized}`);
  if (!filePath.startsWith(PUBLIC_DIR + path.sep) && filePath !== path.join(PUBLIC_DIR, "index.html")) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Forbidden");
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || "application/octet-stream";
    const isCode = [".html", ".css", ".js", ".mjs"].includes(ext);
    res.writeHead(200, {
      "Content-Type": mime,
      "Cache-Control": isCode ? "no-cache" : "public, max-age=3600"
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  applySecurityHeaders(res);

  // Enforce clean URL parsing
  let urlObj;
  try {
    urlObj = new URL(req.url || "/", `http://${req.headers.host || `${HOST}:${PORT}`}`);
  } catch {
    return sendJson(res, 400, { error: "Malformed request URL." });
  }

  if (req.method === "TRACE" || req.method === "TRACK") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Method Not Allowed");
  }

  try {
    if (urlObj.pathname.startsWith("/api/")) {
      await handleApi(req, res, urlObj);
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Method Not Allowed");
    }
    serveStatic(req, res, urlObj);
  } catch (err) {
    const status = err?.status && Number.isInteger(err.status) ? err.status : 500;
    const message = status < 500 ? err.message : "An internal server error occurred.";
    if (status >= 500) console.error("[AJCCB Server Error]", err);
    if (!res.headersSent) sendJson(res, status, { error: message });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Akola Janata Bank portal running securely at http://${HOST}:${PORT}`);
});
