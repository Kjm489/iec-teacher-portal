(() => {
  "use strict";
  const KEY = "iec-cambridge-access-v1";
  const HASH = "d21ac083ba1dbdf25fafafa8d204adfeca0274be53b8953e080c7e4044ec5915";
  const allowed = new Set(["index.html", "certificate.html"]);
  const active = () => sessionStorage.getItem(KEY) === HASH;
  const loginURL = () => {
    const url = new URL("login.html", location.href);
    const page = location.pathname.split("/").pop() || "index.html";
    url.searchParams.set("next", allowed.has(page) ? page : "index.html");
    return url.href;
  };
  function requireAccess() {
    try { if (active()) return true; } catch (_) {}
    document.documentElement.hidden = true;
    location.replace(loginURL());
    return false;
  }
  function logout() {
    sessionStorage.removeItem(KEY);
    location.replace("login.html");
  }
  window.IECAuth = { requireAccess, logout };
  if (document.currentScript.hasAttribute("data-protected")) {
    requireAccess();
    window.addEventListener("pageshow", requireAccess);
  }
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-logout]").forEach(b => b.addEventListener("click", logout));
    const form = document.getElementById("login-form");
    if (!form) return;
    const input = document.getElementById("password");
    const error = document.getElementById("login-error");
    const toggle = document.getElementById("toggle-password");
    const next = new URLSearchParams(location.search).get("next");
    const destination = allowed.has(next) ? next : "index.html";
    toggle.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      toggle.textContent = show ? "Hide" : "Show";
      toggle.setAttribute("aria-pressed", String(show));
    });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      error.textContent = "";
      try {
        const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input.value));
        const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,"0")).join("");
        if (hex !== HASH) { error.textContent = "Incorrect password. Please try again."; input.focus(); return; }
        sessionStorage.setItem(KEY, HASH);
        location.replace(destination);
      } catch (_) { error.textContent = "Access unavailable. Use HTTPS and enable browser session storage."; }
    });
  });
})();
