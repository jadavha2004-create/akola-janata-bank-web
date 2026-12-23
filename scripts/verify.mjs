/**
 * Automated end-to-end API & Security Verification Suite
 * Starts server on ephemeral port or tests running BASE_URL
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const PORT = 3457;
const BASE = `http://127.0.0.1:${PORT}`;

function waitReady(proc) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("Server startup timed out")), 8000);
    proc.stdout.on("data", (d) => {
      if (d.toString().includes("running securely")) { clearTimeout(t); resolve(); }
    });
    proc.stderr.on("data", (d) => console.error("[server stderr]", d.toString()));
    proc.on("exit", (code) => { clearTimeout(t); reject(new Error(`Server exited early with code ${code}`)); });
  });
}

// Compute a real Verhoeff-valid 12-digit Aadhaar for testing (starts with 4)
const D = [
  [0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],
  [5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,8,7,6,5,4,3,2,1,0]
];
const P = [
  [0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],
  [9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]
];
const INV = [0,4,3,2,1,5,6,7,8,9];
function makeValidAadhaar(prefix11) {
  let c = 0;
  const rev = prefix11.split("").reverse().map(Number);
  for (let i = 0; i < rev.length; i++) c = D[c][P[(i + 1) % 8][rev[i]]];
  return prefix11 + String(INV[c]);
}

const VALID_AADHAAR = makeValidAadhaar("49911866524");
const TINY_PNG_B64 = "data:image/png;base64," + Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a,0x00,0x00,0x00,0x0d]).toString("base64");
const FAKE_PDF_B64 = "data:application/pdf;base64," + Buffer.from("NOT A REAL PDF FILE!!").toString("base64");

async function run() {
  const proc = spawn(process.execPath, ["server.mjs"], { env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1" } });
  try {
    await waitReady(proc);
    console.log("PASS: Server started cleanly on port", PORT);

    // 1. Security headers + index.html
    const home = await fetch(`${BASE}/`);
    assert.equal(home.status, 200);
    assert.ok(home.headers.get("content-security-policy")?.includes("default-src 'self'"));
    assert.equal(home.headers.get("x-content-type-options"), "nosniff");
    assert.equal(home.headers.get("x-frame-options"), "DENY");
    console.log("PASS: Strict security headers verified (CSP, nosniff, DENY)");

    // 2. Path traversal blocked
    const trav = await fetch(`${BASE}/..%2fserver.mjs`);
    assert.ok([403, 404].includes(trav.status), `Expected 403/404, got ${trav.status}`);
    console.log("PASS: Path traversal blocked (HTTP", trav.status, ")");

    // 3. Assets present
    const heroImg = await fetch(`${BASE}/assets/hero-bank.jpg`);
    assert.equal(heroImg.status, 200);
    const digImg = await fetch(`${BASE}/assets/digital-banking.jpg`);
    assert.equal(digImg.status, 200);
    console.log("PASS: Custom brand visuals served cleanly");

    // 4. Branches count & filter
    const allBr = await (await fetch(`${BASE}/api/branches`)).json();
    assert.equal(allBr.count, 37);
    const mpBr = await (await fetch(`${BASE}/api/branches?state=Madhya%20Pradesh`)).json();
    assert.equal(mpBr.count, 2);
    console.log("PASS: All 37 branches verified (incl. 2 MP branches)");

    // 5. CSRF enforcement
    const noCsrf = await fetch(`${BASE}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Test", email: "a@b.com", contactNo: "9876543210", message: "No CSRF token test." })
    });
    assert.equal(noCsrf.status, 403);
    console.log("PASS: POST without CSRF token rejected (HTTP 403)");

    // Get session cookie + CSRF token
    const csrfRes = await fetch(`${BASE}/api/security/csrf`);
    const cookie = csrfRes.headers.get("set-cookie").split(";")[0];
    assert.ok(csrfRes.headers.get("set-cookie").includes("HttpOnly"));
    assert.ok(csrfRes.headers.get("set-cookie").includes("SameSite=Strict"));
    const { csrfToken } = await csrfRes.json();
    const postHeaders = { "Content-Type": "application/json", "X-CSRF-Token": csrfToken, Cookie: cookie };
    console.log("PASS: HttpOnly SameSite=Strict CSRF session initialized");

    const baseApp = {
      accountType: "SAVINGS_REGULAR",
      branchId: 1,
      fullName: "Test Citizen Verification",
      dob: "1995-05-15",
      gender: "Male",
      maritalStatus: "Single",
      guardianOrFather: "Father Name",
      motherName: "Mother Name",
      occupation: "Salaried (Private)",
      annualIncome: "₹5 Lakh – ₹10 Lakh",
      education: "Graduate",
      nationality: "Indian",
      pan: "ABCDE1234F",
      aadhaar: VALID_AADHAAR,
      mobile: "9876543210",
      otpVerified: true,
      email: "test.citizen@example.com",
      currentAddress: { line1: "12 Gandhi Nagar Road", line2: "", city: "Akola", district: "Akola", state: "Maharashtra", pincode: "444001" },
      sameAsCurrent: true,
      modeOfOperation: "Single",
      nomineeOptOut: false,
      nominees: [{ name: "Nominee Test", relationship: "Mother", dob: "1968-01-10", percentage: 100, guardianName: "" }],
      initialDeposit: 5000,
      services: { debitCard: true, internetBanking: true, mobileBanking: true, smsAlerts: true, eStatement: true, chequeBook: true },
      declarations: { indianTaxResident: true, isPep: false, kycConsent: true, termsAccepted: true },
      documents: [{ docType: "photo", fileName: "photo.png", dataBase64: TINY_PNG_B64 }]
    };

    // 6. Reject bad PAN
    const badPan = await fetch(`${BASE}/api/accounts/open`, { method: "POST", headers: postHeaders, body: JSON.stringify({ ...baseApp, pan: "INVALID" }) });
    assert.equal(badPan.status, 400);

    // 7. Reject bad Aadhaar checksum
    const badAadh = await fetch(`${BASE}/api/accounts/open`, { method: "POST", headers: postHeaders, body: JSON.stringify({ ...baseApp, aadhaar: "499118665240".slice(0,11) + ((Number(VALID_AADHAAR[11]) + 1) % 10) }) });
    assert.equal(badAadh.status, 400);

    // 8. Reject nominee share != 100
    const badNom = await fetch(`${BASE}/api/accounts/open`, { method: "POST", headers: postHeaders, body: JSON.stringify({ ...baseApp, nominees: [{ ...baseApp.nominees[0], percentage: 60 }] }) });
    assert.equal(badNom.status, 400);

    // 9. Reject spoofed PDF magic bytes
    const badFile = await fetch(`${BASE}/api/accounts/open`, { method: "POST", headers: postHeaders, body: JSON.stringify({ ...baseApp, documents: [{ docType: "pan", fileName: "spoof.pdf", dataBase64: FAKE_PDF_B64 }] }) });
    assert.equal(badFile.status, 400);
    console.log("PASS: Rejects bad PAN, bad Aadhaar checksum, nominee != 100%, spoofed PDF bytes");

    // 10. Valid Open Account submission
    const okRes = await fetch(`${BASE}/api/accounts/open`, { method: "POST", headers: postHeaders, body: JSON.stringify(baseApp) });
    assert.equal(okRes.status, 201);
    const created = await okRes.json();
    assert.ok(/^AJCCB-\d{4}-[0-9A-F]{6}$/.test(created.refNo));
    assert.ok(created.summary.aadhaarMasked.startsWith("XXXX-XXXX-"));
    assert.ok(created.summary.panMasked.includes("****"));
    console.log("PASS: Account opened securely:", created.refNo, "| Masked:", created.summary.panMasked, created.summary.aadhaarMasked);

    // 11. Status lookup enumeration protection
    const wrongL4 = await fetch(`${BASE}/api/accounts/status/${created.refNo}?mobileLast4=0000`);
    assert.equal(wrongL4.status, 404);
    const rightL4 = await fetch(`${BASE}/api/accounts/status/${created.refNo}?mobileLast4=3210`);
    assert.equal(rightL4.status, 200);
    const statusJson = await rightL4.json();
    assert.equal(statusJson.panMasked, created.summary.panMasked);
    assert.ok(!JSON.stringify(statusJson).includes(VALID_AADHAAR), "Raw Aadhaar must NEVER leak!");
    console.log("PASS: Status lookup masks PII and blocks wrong mobile last-4");

    // 12. Complaint ticket + lookup
    const grvRes = await fetch(`${BASE}/api/complaints`, {
      method: "POST", headers: postHeaders,
      body: JSON.stringify({
        customerName: "Test User", accountNo: "100123456789", mobile: "9876543210", email: "t@example.com",
        category: "UPI TRANSACTION FAILURE ENQUIRY", referenceNo: "UTR999888777", txnDate: "2026-12-20"
      })
    });
    assert.equal(grvRes.status, 201);
    const grv = await grvRes.json();
    assert.equal(grv.escalationEmail, "upi@akolajanata.bank.in");
    const grvLookup = await fetch(`${BASE}/api/complaints/status/${grv.ticketId}?mobileLast4=3210`);
    assert.equal(grvLookup.status, 200);
    console.log("PASS: Complaint ticket routed & tracked:", grv.ticketId);

    // 13. Feedback & Positive Pay
    const fbRes = await fetch(`${BASE}/api/feedback`, {
      method: "POST", headers: postHeaders,
      body: JSON.stringify({ name: "Test", email: "t@example.com", contactNo: "9876543210", message: "Clean new website experience!" })
    });
    assert.equal(fbRes.status, 201);
    const ppsRes = await fetch(`${BASE}/api/positive-pay`, {
      method: "POST", headers: postHeaders,
      body: JSON.stringify({ accountNo: "100123456789", chequeNo: "045821", chequeDate: "2026-12-24", amount: 75000, payeeName: "ABC Traders", mobile: "9876543210" })
    });
    assert.equal(ppsRes.status, 201);
    console.log("PASS: Feedback & Positive Pay persisted cleanly");

    console.log("\nALL 13 API & SECURITY CHECKS PASSED!");
  } finally {
    proc.kill();
  }
}

run().catch((err) => { console.error("VERIFY FAILED:", err); process.exit(1); });
