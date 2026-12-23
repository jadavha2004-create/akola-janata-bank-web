/**
 * Centralized API client with automatic CSRF session token handling
 */

let cachedData = null;
let cachedCsrf = null;

export async function getBankData() {
  if (cachedData) return cachedData;
  const res = await fetch("/api/data", { credentials: "same-origin" });
  if (!res.ok) throw new Error("Failed to load bank data.");
  cachedData = await res.json();
  return cachedData;
}

export async function getCsrfToken(forceRefresh = false) {
  if (cachedCsrf && !forceRefresh) return cachedCsrf;
  const res = await fetch("/api/security/csrf", { credentials: "same-origin" });
  if (!res.ok) throw new Error("Failed to initialize security session.");
  const json = await res.json();
  cachedCsrf = json.csrfToken;
  return cachedCsrf;
}

export async function apiPost(url, payload) {
  let token = await getCsrfToken();
  const attempt = async (t) =>
    fetch(url, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": t
      },
      body: JSON.stringify(payload)
    });

  let res = await attempt(token);
  if (res.status === 403) {
    // Retry once with refreshed CSRF token if session rotated
    token = await getCsrfToken(true);
    res = await attempt(token);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (HTTP ${res.status})`);
  }
  return data;
}

export async function apiGet(url) {
  const res = await fetch(url, { credentials: "same-origin" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (HTTP ${res.status})`);
  }
  return data;
}
