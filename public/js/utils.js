/**
 * Security & formatting utilities (strict XSS-safe escaping, Verhoeff Aadhaar check, INR format)
 */

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatINR(amount, maxDecimals = 0) {
  const num = Number(amount || 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: maxDecimals
  }).format(num);
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-IN").format(Number(value || 0));
}

export function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return escapeHtml(iso);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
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
  for (let i = 0; i < arr.length; i++) c = VERHOEFF_D[c][VERHOEFF_P[i % 8][arr[i]]];
  return c === 0;
}

export function isValidPAN(pan) {
  return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(String(pan || "").trim().toUpperCase());
}

export function isValidMobile(m) {
  return /^[6-9][0-9]{9}$/.test(String(m || "").trim());
}

export function isValidEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || "").trim());
}

export function isValidPincode(p) {
  return /^[1-9][0-9]{5}$/.test(String(p || "").trim());
}

export function maskAadhaar(num) {
  const d = String(num || "").replace(/\D/g, "");
  return d.length === 12 ? `XXXX-XXXX-${d.slice(8)}` : "XXXX-XXXX-XXXX";
}

export function maskPAN(pan) {
  const c = String(pan || "").trim().toUpperCase();
  return c.length === 10 ? `${c.slice(0, 3)}XX****${c.slice(9)}` : "XXXXXXXXXX";
}

export function showToast(message, type = "info") {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

export async function copyToClipboard(text, label = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label}: ${text}`, "success");
  } catch {
    showToast(`Could not copy automatically: ${text}`, "info");
  }
}

/** Crisp inline SVG icon library (no external font/CDN dependencies) */
const ICONS = {
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  userPlus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>`,
  piggy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>`,
  calc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  smartphone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  fileText: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  trending: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>`
};

export function icon(name) {
  return ICONS[name] || ICONS.shield;
}

export function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    const name = el.getAttribute("data-icon");
    if (ICONS[name]) el.innerHTML = ICONS[name];
  });
}

/** Page hero banner helper */
export function renderPageHero(crumbLabel, title, subtitle) {
  return `
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <a href="#/">Home</a>
          <span aria-hidden="true">/</span>
          <span>${escapeHtml(crumbLabel)}</span>
        </div>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(subtitle)}</p>
      </div>
    </section>
  `;
}

/** Compute EMI and amortization summary */
export function computeEmi(principal, annualRatePct, tenureYears) {
  const P = Math.max(0, Number(principal || 0));
  const n = Math.max(1, Math.round(Number(tenureYears || 1) * 12));
  const r = Math.max(0, Number(annualRatePct || 0)) / 1200;
  if (r === 0) {
    const emi = P / n;
    return { emi, totalInterest: 0, totalPayment: P, months: n };
  }
  const factor = Math.pow(1 + r, n);
  const emi = (P * r * factor) / (factor - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;
  return { emi, totalInterest, totalPayment, months: n };
}

/** Compute FD maturity (simple for <=180 days, quarterly compound for >180 days) */
export function computeFdMaturity(principal, annualRatePct, days) {
  const P = Math.max(0, Number(principal || 0));
  const r = Math.max(0, Number(annualRatePct || 0)) / 100;
  const d = Math.max(1, Number(days || 1));
  const years = d / 365;
  let maturity;
  let method;
  if (d <= 180) {
    maturity = P * (1 + r * years);
    method = "Simple Interest";
  } else {
    maturity = P * Math.pow(1 + r / 4, 4 * years);
    method = "Quarterly Compounding";
  }
  return { maturity, interest: maturity - P, method };
}

/** Simple SVG donut chart */
export function renderDonutSvg(primaryVal, secondaryVal, primaryColor = "#FFE047", secondaryColor = "#38BDF8") {
  const total = Math.max(1, primaryVal + secondaryVal);
  const r = 56;
  const circ = 2 * Math.PI * r;
  const pLen = (primaryVal / total) * circ;
  const sLen = circ - pLen;
  const pPct = Math.round((primaryVal / total) * 100);
  return `
    <svg width="146" height="146" viewBox="0 0 146 146" aria-hidden="true">
      <circle cx="73" cy="73" r="${r}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="18"/>
      <circle cx="73" cy="73" r="${r}" fill="none" stroke="${secondaryColor}" stroke-width="18"
        stroke-dasharray="${sLen} ${circ}" stroke-dashoffset="0" transform="rotate(-90 73 73)"/>
      <circle cx="73" cy="73" r="${r}" fill="none" stroke="${primaryColor}" stroke-width="18"
        stroke-dasharray="${pLen} ${circ}" stroke-dashoffset="${-sLen}" transform="rotate(-90 73 73)"/>
      <text x="73" y="69" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">${pPct}%</text>
      <text x="73" y="88" text-anchor="middle" fill="rgba(255,255,255,0.72)" font-size="11">Interest</text>
    </svg>
  `;
}
