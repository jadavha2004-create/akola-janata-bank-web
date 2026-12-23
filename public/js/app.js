import { getBankData, getCsrfToken } from "./api.js";
import { renderAbout, renderFinancials, renderLeadership } from "./pages/about.js";
import { renderCalculators, renderCharges, renderDeposits, renderLoans } from "./pages/banking.js";
import { renderBranches } from "./pages/branches.js";
import { renderDigital } from "./pages/digital.js";
import { renderHome } from "./pages/home.js";
import { renderCareers, renderDownloads, renderNotices, renderPrivacy } from "./pages/notices.js";
import { renderOpenAccount } from "./pages/open-account.js";
import { renderSupport } from "./pages/support.js";
import { escapeHtml, hydrateIcons } from "./utils.js";

let BANK_DATA = null;

const ROUTES = [
  { path: "/", nav: "home", title: "Home", render: renderHome },
  { path: "/about", nav: "about", title: "About Us", render: renderAbout },
  { path: "/financials", nav: "about", title: "Financial Strength", render: renderFinancials },
  { path: "/leadership", nav: "about", title: "Board & Chairmen", render: renderLeadership },
  { path: "/deposits", nav: "products", title: "Deposits & FD Rates", render: renderDeposits },
  { path: "/loans", nav: "products", title: "Loans & Advances", render: renderLoans },
  { path: "/charges", nav: "products", title: "Service Charges", render: renderCharges },
  { path: "/calculators", nav: "products", title: "Calculators", render: renderCalculators },
  { path: "/digital", nav: "digital", title: "Digital Banking", render: renderDigital },
  { path: "/branches", nav: "about", title: "Branches & Directory", render: renderBranches },
  { path: "/careers", nav: "about", title: "Careers", render: renderCareers },
  { path: "/notices", nav: "about", title: "Notices & Tenders", render: renderNotices },
  { path: "/downloads", nav: "downloads", title: "Downloads", render: renderDownloads },
  { path: "/support", nav: "support", title: "Support & Security", render: renderSupport },
  { path: "/privacy", nav: "support", title: "Privacy Policy", render: renderPrivacy },
  { path: "/open-account", nav: "open-account", title: "Open Account", render: renderOpenAccount }
];

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const qIdx = raw.indexOf("?");
  const pathname = (qIdx >= 0 ? raw.slice(0, qIdx) : raw) || "/";
  const params = new URLSearchParams(qIdx >= 0 ? raw.slice(qIdx + 1) : "");
  return { pathname, params };
}

function updateActiveNav(navKey) {
  document.querySelectorAll(".main-nav .nav-link").forEach((el) => {
    el.classList.toggle("active", el.dataset.nav === navKey);
  });
}

function renderRoute() {
  if (!BANK_DATA) return;
  const main = document.getElementById("main-content");
  const { pathname, params } = parseHash();
  const route = ROUTES.find((r) => r.path === pathname) || ROUTES[0];

  document.title = `${route.title} | The Akola Janata Commercial Co-Operative Bank Ltd., Akola`;
  updateActiveNav(route.nav);
  closeMobileDrawer();
  document.querySelectorAll(".nav-dropdown.open").forEach((d) => {
    d.classList.remove("open");
    d.querySelector(".nav-drop-btn")?.setAttribute("aria-expanded", "false");
  });

  route.render(BANK_DATA, main, params);
  hydrateIcons(main);
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* Mobile drawer */
const drawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("mobile-drawer-backdrop");
const mobileBtn = document.getElementById("mobile-menu-btn");

function openMobileDrawer() {
  drawer.hidden = false;
  drawerBackdrop.hidden = false;
  mobileBtn.setAttribute("aria-expanded", "true");
}
function closeMobileDrawer() {
  drawer.hidden = true;
  drawerBackdrop.hidden = true;
  mobileBtn.setAttribute("aria-expanded", "false");
}

/* Global Search index */
function buildSearchIndex(data) {
  const idx = [
    { title: "Open New Account Online", sub: "6-step guided Savings, Current, FD, RD & Demat opening", href: "#/open-account", badge: "Action" },
    { title: "Track Account Application", sub: "Check status with Reference No + mobile last 4", href: "#/open-account?tab=track", badge: "Action" },
    { title: "EMI & FD Calculators", sub: "Interactive loan EMI and fixed deposit maturity tools", href: "#/calculators", badge: "Tool" },
    { title: "AJCCB PayJan Mobile Banking", sub: "IMPS/NEFT 24×7 app, ₹50,000 daily limit", href: "#/digital?tab=payjan", badge: "Digital" },
    { title: "NEFT / RTGS / IMPS / UPI & Demand Draft", sub: "Settlement desks & IFSC prefix AKJB", href: "#/digital?tab=payments", badge: "Digital" },
    { title: "Positive Pay System (Cheque Safety)", sub: "Register cheques before clearing", href: "#/digital?tab=positive-pay", badge: "Security" },
    { title: "CDSL D-MAT & Franking Services", sub: "DP-23100, ₹0 opening, ₹200 AMC, BSDA", href: "#/digital?tab=demat", badge: "Demat" },
    { title: "PAN–Aadhaar Linking (Section 139AA)", sub: "7 consequences of inoperative PAN", href: "#/digital?tab=pan-aadhaar", badge: "Compliance" },
    { title: "Customer Protect / Report Fraud", sub: "Block card, UPI/IMPS/E-Com failure tickets", href: "#/support", badge: "Support" },
    { title: "10 Safe Digital Banking Rules", sub: "Cyber fraud safety checklist", href: "#/support?tab=cyber-safety", badge: "Security" },
    { title: "Safe Deposit Lockers & Charges", sub: "Small A (₹826) to Jumbo (₹5,900) incl. GST", href: "#/charges", badge: "Charges" },
    { title: "Financial Strength (FY 2024–25)", sub: "₹2,071.82 Cr Working Capital, ₹1,706.60 Cr Deposits", href: "#/financials", badge: "About" },
    { title: "Board of Directors & 36 Branch Chairmen", sub: "Governance & leadership directory", href: "#/leadership", badge: "About" },
    { title: "Careers (14 Posts / 9 Roles)", sub: "Law, CA, MBA, CISO, DBA, Cloud & IT", href: "#/careers", badge: "Careers" },
    { title: "Unclaimed Deposits (DEAF Scheme)", sub: "5-step claim guide & inactive account lists", href: "#/notices", badge: "Notices" },
    { title: "Annual Reports & Forms Archive", sub: "8 Annual Reports (2018–2026) & 20 PDFs", href: "#/downloads", badge: "Downloads" }
  ];

  for (const b of data.branches) {
    idx.push({
      title: `${b.name} Branch (${b.district})`,
      sub: `${b.address} · ${b.phone}`,
      href: "#/branches",
      badge: "Branch"
    });
  }
  for (const l of data.loans.items) {
    idx.push({
      title: l.name,
      sub: `${l.group} · from ${l.rates[0]}`,
      href: "#/loans",
      badge: "Loan"
    });
  }
  for (const r of data.deposits.rates) {
    idx.push({
      title: r.tenure,
      sub: `${r.category} · Gen ${r.displayGeneral} / Sr ${r.displaySenior}`,
      href: "#/deposits",
      badge: "Deposit"
    });
  }
  return idx;
}

let SEARCH_INDEX = [];
const searchModal = document.getElementById("search-modal");
const searchInput = document.getElementById("global-search-input");
const searchResults = document.getElementById("global-search-results");

function openSearch() {
  searchModal.hidden = false;
  searchInput.value = "";
  renderSearchResults("");
  setTimeout(() => searchInput.focus(), 30);
}
function closeSearch() {
  searchModal.hidden = true;
}
function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = `<p class="search-hint">Try searching: <em>Housing Loan, Senior Citizen, Nagpur, Locker, PayJan, Positive Pay, Grievance, Careers…</em></p>`;
    return;
  }
  const hits = SEARCH_INDEX.filter((item) => `${item.title} ${item.sub} ${item.badge}`.toLowerCase().includes(q)).slice(0, 14);
  if (!hits.length) {
    searchResults.innerHTML = `<p class="search-hint">No matches found for “${escapeHtml(query)}”.</p>`;
    return;
  }
  searchResults.innerHTML = hits.map((h) => `
    <a href="${escapeHtml(h.href)}" class="search-hit" data-close-search>
      <div>
        <div class="search-hit-title">${escapeHtml(h.title)}</div>
        <div class="search-hit-sub">${escapeHtml(h.sub)}</div>
      </div>
      <span class="pill pill-navy">${escapeHtml(h.badge)}</span>
    </a>
  `).join("");
}

async function init() {
  hydrateIcons(document);
  document.getElementById("footer-year").textContent = String(new Date().getFullYear());

  // Dropdown keyboard/click toggle
  document.querySelectorAll(".nav-dropdown").forEach((dd) => {
    const btn = dd.querySelector(".nav-drop-btn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dd.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });
  document.addEventListener("click", () => {
    document.querySelectorAll(".nav-dropdown.open").forEach((dd) => {
      dd.classList.remove("open");
      dd.querySelector(".nav-drop-btn")?.setAttribute("aria-expanded", "false");
    });
  });

  mobileBtn.addEventListener("click", openMobileDrawer);
  document.getElementById("mobile-close-btn").addEventListener("click", closeMobileDrawer);
  drawerBackdrop.addEventListener("click", closeMobileDrawer);

  document.getElementById("search-open-btn").addEventListener("click", openSearch);
  document.getElementById("search-close-btn").addEventListener("click", closeSearch);
  searchModal.addEventListener("click", (e) => {
    if (e.target === searchModal || e.target.closest("[data-close-search]")) closeSearch();
  });
  searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
    if (e.key === "Escape") { closeSearch(); closeMobileDrawer(); }
  });

  try {
    const [data] = await Promise.all([getBankData(), getCsrfToken()]);
    BANK_DATA = data;
    SEARCH_INDEX = buildSearchIndex(data);
    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  } catch (err) {
    document.getElementById("main-content").innerHTML = `
      <div class="container section">
        <div class="alert-box alert-error">
          <strong>Unable to initialize portal:</strong> ${escapeHtml(err.message)}. Ensure the Node server is running via <code>node server.mjs</code>.
        </div>
      </div>
    `;
  }
}

init();
