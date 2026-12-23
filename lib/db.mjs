import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const DATA_DIR = path.resolve(process.cwd(), "data");
fs.mkdirSync(DATA_DIR, { recursive: true });
const DB_PATH = path.join(DATA_DIR, "ajccb.db");

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS account_applications (
    ref_no TEXT PRIMARY KEY,
    account_type TEXT NOT NULL,
    branch_id INTEGER NOT NULL,
    branch_name TEXT NOT NULL,
    full_name TEXT NOT NULL,
    dob TEXT NOT NULL,
    gender TEXT NOT NULL,
    marital_status TEXT NOT NULL,
    guardian_or_father TEXT NOT NULL,
    mother_name TEXT NOT NULL,
    occupation TEXT NOT NULL,
    annual_income TEXT NOT NULL,
    education TEXT NOT NULL,
    nationality TEXT NOT NULL,
    pan_enc TEXT NOT NULL,
    pan_masked TEXT NOT NULL,
    aadhaar_enc TEXT NOT NULL,
    aadhaar_masked TEXT NOT NULL,
    mobile TEXT NOT NULL,
    mobile_last4 TEXT NOT NULL,
    email TEXT NOT NULL,
    current_address_json TEXT NOT NULL,
    permanent_address_json TEXT NOT NULL,
    mode_of_operation TEXT NOT NULL,
    nominees_json TEXT NOT NULL,
    services_json TEXT NOT NULL,
    initial_deposit INTEGER NOT NULL DEFAULT 0,
    declarations_json TEXT NOT NULL,
    documents_json TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'SUBMITTED_PENDING_BRANCH_KYC',
    status_note TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS complaints (
    ticket_id TEXT PRIMARY KEY,
    customer_name TEXT NOT NULL,
    account_no_masked TEXT NOT NULL,
    mobile TEXT NOT NULL,
    mobile_last4 TEXT NOT NULL,
    email TEXT NOT NULL,
    category TEXT NOT NULL,
    reference_no TEXT,
    txn_date TEXT,
    description TEXT,
    escalation_email TEXT NOT NULL,
    escalation_phone TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'OPEN',
    sla_note TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS feedback (
    feedback_id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    contact_no TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS positive_pay (
    pps_ref TEXT PRIMARY KEY,
    account_no_masked TEXT NOT NULL,
    cheque_no TEXT NOT NULL,
    cheque_date TEXT NOT NULL,
    amount REAL NOT NULL,
    payee_name TEXT NOT NULL,
    mobile_last4 TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'REGISTERED',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_type TEXT NOT NULL,
    ref_id TEXT,
    ip_hash TEXT,
    created_at TEXT NOT NULL
  );
`);

export const stmts = {
  insertApplication: db.prepare(`
    INSERT INTO account_applications (
      ref_no, account_type, branch_id, branch_name, full_name, dob, gender, marital_status,
      guardian_or_father, mother_name, occupation, annual_income, education, nationality,
      pan_enc, pan_masked, aadhaar_enc, aadhaar_masked, mobile, mobile_last4, email,
      current_address_json, permanent_address_json, mode_of_operation, nominees_json,
      services_json, initial_deposit, declarations_json, documents_json, status, status_note, created_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
  `),
  getApplicationStatus: db.prepare(`
    SELECT ref_no, account_type, branch_id, branch_name, full_name, pan_masked, aadhaar_masked,
           mobile_last4, email, mode_of_operation, services_json, initial_deposit, documents_json,
           status, status_note, created_at
    FROM account_applications WHERE ref_no = ? AND mobile_last4 = ?
  `),
  insertComplaint: db.prepare(`
    INSERT INTO complaints (
      ticket_id, customer_name, account_no_masked, mobile, mobile_last4, email,
      category, reference_no, txn_date, description, escalation_email, escalation_phone,
      status, sla_note, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),
  getComplaintStatus: db.prepare(`
    SELECT ticket_id, customer_name, account_no_masked, category, reference_no, txn_date,
           escalation_email, escalation_phone, status, sla_note, created_at
    FROM complaints WHERE ticket_id = ? AND mobile_last4 = ?
  `),
  insertFeedback: db.prepare(`
    INSERT INTO feedback (feedback_id, name, email, contact_no, message, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `),
  insertPositivePay: db.prepare(`
    INSERT INTO positive_pay (
      pps_ref, account_no_masked, cheque_no, cheque_date, amount, payee_name, mobile_last4, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),
  insertAudit: db.prepare(`
    INSERT INTO audit_log (event_type, ref_id, ip_hash, created_at) VALUES (?, ?, ?, ?)
  `),
  countStats: db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM account_applications) AS applications,
      (SELECT COUNT(*) FROM complaints) AS complaints,
      (SELECT COUNT(*) FROM feedback) AS feedback,
      (SELECT COUNT(*) FROM positive_pay) AS positive_pay
  `)
};
