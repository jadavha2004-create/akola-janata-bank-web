import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const KEY_FILE = path.resolve(process.cwd(), "data", ".encryption.key");

/** Load or generate a persistent 32-byte AES-256-GCM key */
function getEncryptionKey() {
  const envKey = process.env.DATA_ENCRYPTION_KEY;
  if (envKey) {
    if (/^[0-9a-fA-F]{64}$/.test(envKey)) {
      return Buffer.from(envKey, "hex");
    }
    // Derive 32-byte key if platform (e.g., Render generateValue) supplies a base64/text secret
    return crypto.createHash("sha256").update(envKey, "utf8").digest();
  }
  fs.mkdirSync(path.dirname(KEY_FILE), { recursive: true });
  if (fs.existsSync(KEY_FILE)) {
    const raw = fs.readFileSync(KEY_FILE, "utf8").trim();
    if (/^[0-9a-fA-F]{64}$/.test(raw)) return Buffer.from(raw, "hex");
  }
  const generated = crypto.randomBytes(32);
  fs.writeFileSync(KEY_FILE, generated.toString("hex"), { mode: 0o600 });
  return generated;
}

const ENC_KEY = getEncryptionKey();

export function encryptPII(plaintext) {
  if (!plaintext) return "";
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", ENC_KEY, iv);
  const enc = Buffer.concat([cipher.update(String(plaintext), "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64")}.${tag.toString("base64")}.${enc.toString("base64")}`;
}

export function maskAadhaar(num) {
  const digits = String(num || "").replace(/\D/g, "");
  if (digits.length !== 12) return "XXXX-XXXX-XXXX";
  return `XXXX-XXXX-${digits.slice(8)}`;
}

export function maskPAN(pan) {
  const clean = String(pan || "").trim().toUpperCase();
  if (clean.length !== 10) return "XXXXXXXXXX";
  return `${clean.slice(0, 3)}XX****${clean.slice(9)}`;
}

/** Verhoeff checksum algorithm used by UIDAI for 12-digit Aadhaar numbers */
const VERHOEFF_D = [
  [0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],
  [5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,8,7,6,5,4,3,2,1,0]
];
const VERHOEFF_P = [
  [0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],
  [9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]
];

export function isValidAadhaar(num) {
  const digits = String(num || "").replace(/\s+/g, "");
  if (!/^[2-9][0-9]{11}$/.test(digits)) return false;
  let c = 0;
  const arr = digits.split("").reverse().map(Number);
  for (let i = 0; i < arr.length; i++) {
    c = VERHOEFF_D[c][VERHOEFF_P[i % 8][arr[i]]];
  }
  return c === 0;
}

export function isValidPAN(pan) {
  return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(String(pan || "").trim().toUpperCase());
}

export function isValidMobile(mobile) {
  return /^[6-9][0-9]{9}$/.test(String(mobile || "").trim());
}

export function isValidEmail(email) {
  const s = String(email || "").trim();
  return s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
}

export function isValidPincode(pin) {
  return /^[1-9][0-9]{5}$/.test(String(pin || "").trim());
}

export function sanitizeText(value, maxLen = 200) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F<>]/g, "").trim().slice(0, maxLen);
}

export function calculateAge(dobIso) {
  const d = new Date(dobIso);
  if (Number.isNaN(d.getTime())) return -1;
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
  return age;
}

export function generateReference(prefix) {
  const year = new Date().getFullYear();
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${year}-${rand}`;
}

export function safeEqual(a, b) {
  const ba = Buffer.from(String(a || ""), "utf8");
  const bb = Buffer.from(String(b || ""), "utf8");
  if (ba.length !== bb.length || ba.length === 0) return false;
  return crypto.timingSafeEqual(ba, bb);
}

/** Magic-byte check for uploaded KYC documents (PDF, JPEG, PNG) */
export function verifyFileMagicBytes(buffer, declaredExt) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 8) return false;
  if (declaredExt === ".pdf") {
    return buffer.subarray(0, 4).toString("ascii") === "%PDF";
  }
  if (declaredExt === ".jpg" || declaredExt === ".jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (declaredExt === ".png") {
    return (
      buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47 &&
      buffer[4] === 0x0d && buffer[5] === 0x0a && buffer[6] === 0x1a && buffer[7] === 0x0a
    );
  }
  return false;
}

/** Sliding-window in-memory rate limiter */
export class RateLimiter {
  constructor() {
    this.buckets = new Map();
  }

  check(key, limit, windowMs) {
    const now = Date.now();
    const list = (this.buckets.get(key) || []).filter((ts) => now - ts < windowMs);
    if (list.length >= limit) {
      this.buckets.set(key, list);
      return { allowed: false, retryAfterSec: Math.ceil((windowMs - (now - list[0])) / 1000) };
    }
    list.push(now);
    this.buckets.set(key, list);
    if (this.buckets.size > 5000) {
      for (const [k, v] of this.buckets) {
        if (!v.length || now - v[v.length - 1] > windowMs * 2) this.buckets.delete(k);
      }
    }
    return { allowed: true, retryAfterSec: 0 };
  }
}

/** CSRF session store (in-memory, bound to HttpOnly SameSite=Strict cookie) */
export class SessionStore {
  constructor(ttlMs = 1000 * 60 * 60 * 2) {
    this.ttlMs = ttlMs;
    this.sessions = new Map();
  }

  getOrCreate(sid) {
    const now = Date.now();
    if (sid && this.sessions.has(sid)) {
      const s = this.sessions.get(sid);
      if (now - s.createdAt < this.ttlMs) {
        return { sid, csrfToken: s.csrfToken, isNew: false };
      }
    }
    const newSid = crypto.randomBytes(24).toString("base64url");
    const csrfToken = crypto.randomBytes(32).toString("base64url");
    this.sessions.set(newSid, { csrfToken, createdAt: now });
    if (this.sessions.size > 10000) {
      for (const [k, v] of this.sessions) {
        if (now - v.createdAt >= this.ttlMs) this.sessions.delete(k);
      }
    }
    return { sid: newSid, csrfToken, isNew: true };
  }

  verifyCsrf(sid, token) {
    if (!sid || !token || !this.sessions.has(sid)) return false;
    const s = this.sessions.get(sid);
    if (Date.now() - s.createdAt >= this.ttlMs) {
      this.sessions.delete(sid);
      return false;
    }
    return safeEqual(s.csrfToken, token);
  }
}

export function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of String(cookieHeader).split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

export function applySecurityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  res.setHeader(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self'",
      "style-src-attr 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self'",
      "form-action 'self'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'"
    ].join("; ")
  );
  if (process.env.SECURE_COOKIES === "true") {
    res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }
}
