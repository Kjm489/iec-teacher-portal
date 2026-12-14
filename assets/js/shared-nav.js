
(() => {
  "use strict";

  if (document.getElementById("iec-shared-nav")) return;

  // Remove legacy headers.
  document.querySelectorAll("header.site-header, body > header").forEach(el => {
    if (!el.closest("#iec-shared-nav")) {
      el.style.setProperty("display", "none", "important");
    }
  });

  document.querySelectorAll(".legacy-portal-links").forEach(el => el.remove());

  // Resolve links relative to the shared navigation script.
  const scriptUrl = document.currentScript
    ? document.currentScript.src
    : new URL("/assets/js/shared-nav.js", location.href).href;

  const siteRoot = new URL("../../", scriptUrl);

  const root = document.createElement("div");

  root.id = "iec-shared-nav";
  root.setAttribute("data-iec-navigation", "v7");

  root.style.cssText = `
    position:sticky;
    top:0;
    z-index:2147483000;
    isolation:isolate;
  `;

  root.attachShadow({ mode: "open" });

  root.shadowRoot.innerHTML = `
  <style>

  :host {
    all:initial;
    display:block;
    font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
    color:#142747;
  }

  * {
    box-sizing:border-box;
  }

  .header {
    background:#fff;
    border-bottom:1px solid #dce4ee;
    box-shadow:0 2px 12px rgba(20,39,71,.035);
  }

  .headrow {
    max-width:1240px;
    margin:auto;
    padding:13px 24px;
    min-height:78px;
    display:flex;
    align-items:center;
    gap:20px;
    justify-content:space-between;
  }

  .brand {
    display:inline-flex;
    align-items:center;
    gap:12px;
    color:#142747;
    text-decoration:none;
    min-width:0;
  }

  .mark {
    width:49px;
    height:49px;
    display:grid;
    place-items:center;
    border-radius:13px;
    background:#812d45;
    color:white;
    font-size:17px;
    font-weight:900;
    letter-spacing:-.5px;
    flex-shrink:0;
  }

  .brandname {
    font-size:15px;
    font-weight:850;
    letter-spacing:-.35px;
    line-height:1.18;
  }

  .brandname small {
    display:block;
    margin-top:5px;
    font-size:10px;
    letter-spacing:1.2px;
    color:#61718a;
    font-weight:750;
  }

  .headright {
    display:flex;
    align-items:center;
    gap:12px;
    flex-shrink:0;
  }

  .quiet {
    font-size:13px;
    font-weight:750;
    color:#445774;
    text-decoration:none;
    border-radius:9px;
    padding:11px 13px;
  }

  .quiet:hover {
    background:#f4f6fa;
  }

  .menu {
    display:inline-flex;
    align-items:center;
    gap:12px;
    border:1px solid #dce4ee;
    border-radius:12px;
    background:#142747;
    color:white;
    padding:12px 17px;
    font-size:14px;
    font-weight:800;
    cursor:pointer;
    transition:background .18s,transform .18s;
  }

  .menu:hover {
    background:#812d45;
    transform:translateY(-1px);
  }

  .hamb {
    width:18px;
    display:grid;
    gap:4px;
  }

  .hamb i {
    display:block;
    width:18px;
    height:2px;
    border-radius:4px;
    background:currentColor;
  }

  .veil {
    position:fixed;
    inset:0;
    background:rgba(9,23,44,.43);
    opacity:0;
    visibility:hidden;
    pointer-events:none;
    transition:opacity .22s,visibility .22s;
    z-index:2;
  }

  .drawer {
    position:fixed;
    right:0;
    top:0;
    height:100vh;
    height:100dvh;
    width:min(440px,100vw);
    background:#f7f9fc;
    box-shadow:-25px 0 65px rgba(13,29,51,.18);
    transform:translateX(105%);
    visibility:hidden;
    transition:transform .26s ease,visibility .26s;
    z-index:3;
    display:flex;
    flex-direction:column;
    overflow:auto;
    overscroll-behavior:contain;
  }

  .is-open .veil {
    opacity:1;
    visibility:visible;
    pointer-events:auto;
  }

  .is-open .drawer {
    transform:translateX(0);
    visibility:visible;
  }

  .drawer-top {
    padding:24px 26px 20px;
    background:#142747;
    color:white;
  }

  .drawer-topline {
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:12px;
  }

  .drawer-mark {
    display:inline-flex;
    align-items:center;
    gap:10px;
    font-weight:850;
    font-size:18px;
  }

  .drawer-mark b {
    background:#812d45;
    border-radius:9px;
    padding:9px 10px;
  }

  .close {
    border:1px solid rgba(255,255,255,.27);
    width:39px;
    height:39px;
    display:grid;
    place-items:center;
    background:rgba(255,255,255,.1);
    border-radius:10px;
    color:#fff;
    font-size:23px;
    line-height:1;
    cursor:pointer;
    flex-shrink:0;
  }

  .subtitle {
    font-size:13px;
    color:#cbd6e6;
    margin:14px 0 0;
    line-height:1.6;
  }

  .drawer-body {
    padding:20px;
    flex:1;
  }

  .section-label {
    font-size:10px;
    letter-spacing:1.8px;
    color:#812d45;
    font-weight:900;
    margin:10px 12px;
  }

  .navlink,.group-btn {
    display:flex;
    align-items:center;
    gap:12px;
    padding:14px 13px;
    border-radius:11px;
    text-decoration:none;
    color:#142747;
    font-size:14px;
    font-weight:760;
    width:100%;
    text-align:left;
    border:0;
    background:transparent;
    cursor:pointer;
  }

  .navlink:hover,
  .group-btn:hover,
  .sub a:hover {
    background:#eaf0f7;
  }

  .navlink[aria-current=page] {
    background:#f6e7ed;
    color:#812d45;
  }

  .ico {
    display:grid;
    place-items:center;
    width:34px;
    height:34px;
    border-radius:9px;
    background:white;
    border:1px solid #e0e6ee;
    font-size:17px;
    flex-shrink:0;
  }

  .arrow {
    margin-left:auto;
    font-size:16px;
    color:#60748d;
    transition:transform .16s;
  }

  .group-btn[aria-expanded=true] .arrow {
    transform:rotate(180deg);
  }

  .sub {
    padding:1px 0 7px 56px;
    display:none;
  }

  .sub.open {
    display:block;
  }

  .sub a {
    display:block;
    padding:11px 12px;
    border-radius:8px;
    color:#425774;
    text-decoration:none;
    font-size:13px;
    font-weight:700;
  }

  .rule {
    height:1px;
    background:#e0e6ee;
    margin:15px 9px;
  }

  .drawer-footer {
    padding:16px 25px 24px;
    border-top:1px solid #e0e6ee;
    font-size:12px;
    color:#66768b;
    line-height:1.7;
  }

  .drawer-footer strong {
    display:block;
    color:#142747;
    font-size:13px;
  }

  .drawer-footer a {
    color:#812d45;
    font-weight:750;
    text-decoration:none;
  }

  button:focus-visible,
  a:focus-visible {
    outline:3px solid #c96583;
    outline-offset:3px;
  }

  @media(max-width:650px) {
    .headrow {
      padding:11px 16px;
      min-height:69px;
      gap:10px;
    }

    .mark {
      width:43px;
      height:43px;
    }

    .brand {
      gap:9px;
    }

    .brandname {
      font-size:13px;
    }

    .brandname small {
      font-size:8px;
      letter-spacing:.6px;
      line-height:1.4;
    }

    .quiet {
      display:none;
    }

    .menu {
      padding:11px 13px;
    }

    .menu .menutext {
      display:none;
    }

    .drawer-body {
      padding:16px;
    }
  }

  @media(prefers-reduced-motion:reduce) {
    *,*::before,*::after {
      transition:none!important;
    }
  }

  </style>

  <div id="shell">

    <header class="header">

      <div class="headrow">

        <a class="brand"
           href="/index.html"
           aria-label="International Educators Centre home">

          <span class="mark">IEC</span>

          <span class="brandname">
            IEC TEACHER PORTAL
            <small>INTERNATIONAL EDUCATORS CENTRE</small>
          </span>

        </a>

        <div class="headright">

          <a class="quiet" href="/portal.html">
            OIC Lesson Library
          </a>

          <button class="menu"
                  id="open-menu"
                  type="button"
                  aria-label="Open site navigation"
                  aria-haspopup="dialog"
                  aria-expanded="false"
                  aria-controls="drawer">

            <span class="menutext">Explore Portal</span>

            <span class="hamb" aria-hidden="true">
              <i></i><i></i><i></i>
            </span>

          </button>

        </div>

      </div>

    </header>

    <div class="veil" id="veil" aria-hidden="true"></div>

    <div class="drawer"
         id="drawer"
         role="dialog"
         aria-modal="true"
         aria-label="IEC Teacher Portal menu"
         aria-hidden="true"
         tabindex="-1"
         inert>

      <div class="drawer-top">

        <div class="drawer-topline">

          <span class="drawer-mark">
            <b>IEC</b> Explore Portal
          </span>

          <button class="close"
                  id="close-menu"
                  type="button"
                  aria-label="Close menu">×</button>

        </div>

        <p class="subtitle">
          International Educators Centre<br>
          Professional development, academic leadership
          and lifelong learning.
        </p>

      </div>

      <div class="drawer-body">

        <div class="section-label">YOUR WORKSPACE</div>

        



        <a class="navlink"
           href="/index.html"
           data-route="home">
          <span class="ico">⌂</span>
          Portal home
        </a>

        <a class="navlink"
           href="/portal.html"
           data-route="oic">
          <span class="ico">▤</span>
          OIC ESL lesson library
        </a>

        <a class="navlink"
           href="/courses/index.html"
           data-route="courses">
          <span class="ico">◈</span>
          IEC professional courses
        </a>

        <a class="navlink"
           href="/iec-english-pathway-v4.html"
           data-route="english">
          <span class="ico">A+</span>
          English proficiency pathway
        </a>

        <a class="navlink"
           href="/bsr-english-assessment/login.html"
           data-route="bsr">
          <span class="ico">
            <svg xmlns="http://www.w3.org/2000/svg"
                 width="20" height="20"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">
              <rect x="5" y="3" width="14" height="18" rx="2"/>
              <path d="m9 12 2 2 4-4"/>
              <path d="M9 7h6"/>
              <path d="M9 17h6"/>
            </svg>
          </span>
          BSR English Proficiency Assessment
        </a>

        <a class="navlink"
           href="/iec-cambridge-pathway/index.html"
           data-route="cambridge">
          <span class="ico">▣</span>
          Cambridge After-School Orientation
        </a>

        <div class="rule"></div>

        <div class="section-label">
          PROFESSIONAL DEVELOPMENT
        </div>

        <button class="group-btn"
                type="button"
                data-group="training"
                aria-expanded="false"
                aria-controls="training-links">

          <span class="ico">✦</span>
          Teacher development
          <span class="arrow">⌄</span>

        </button>

        <div class="sub" id="training-links">

          <a href="/index.html#development">
            External training providers
          </a>

          <a href="/courses/index.html">
            IEC professional development pathways
          </a>

          <a href="/iec-english-pathway-v4.html">
            A2–C1 and DET development
          </a>

        </div>

        <button class="group-btn"
                type="button"
                data-group="resources"
                aria-expanded="false"
                aria-controls="resources-links">

          <span class="ico">▦</span>
          Teaching resources
          <span class="arrow">⌄</span>

        </button>

        <div class="sub" id="resources-links">

          <a href="/index.html#open-resources">
            Free and open resources
          </a>

          <a href="/index.html#games">
            Games and PowerPoint
          </a>

          <a href="/portal.html">
            OIC lesson plans
          </a>

        </div>

        <div class="rule"></div>

        <div class="section-label">ABOUT IEC</div>

        <a class="navlink"
           href="/index.html#independent-platform">
          <span class="ico">ⓘ</span>
          International Educators Centre
        </a>

      </div>

      <div class="drawer-footer">

        <strong>International Educators Centre</strong>

        Independent professional learning platform.<br>

        Founded by Dr. Kevin J. Moore.<br>

        © 2026 Dr. Kevin J. Moore.<br><br>

        <a href="/index.html">Return to homepage</a>

      </div>

    </div>

  </div>`;

  const shadow = root.shadowRoot;

  // Resolve site-root links for GitHub Pages,
  // custom domains and local file access.
  shadow.querySelectorAll('a[href^="/"]').forEach(link => {
    link.href = new URL(
      link.getAttribute("href").slice(1),
      siteRoot
    ).href;
  });

  const shell = shadow.getElementById("shell");
  const openBtn = shadow.getElementById("open-menu");
  const closeBtn = shadow.getElementById("close-menu");
  const drawer = shadow.getElementById("drawer");
  const veil = shadow.getElementById("veil");

  let previousFocus = null;
  let previousOverflow = "";

  const isOpen = () => shell.classList.contains("is-open");

  function toggleMenu(open) {
    if (open === isOpen()) return;

    if (open) {
      previousFocus = shadow.activeElement
        || document.activeElement;

      previousOverflow = document.body.style.overflow;

      drawer.inert = false;
      drawer.setAttribute("aria-hidden", "false");

      shell.classList.add("is-open");

      openBtn.setAttribute("aria-expanded", "true");

      document.body.style.overflow = "hidden";

      closeBtn.focus();

    } else {
      shell.classList.remove("is-open");

      openBtn.setAttribute("aria-expanded", "false");

      document.body.style.overflow = previousOverflow;

      if (
        previousFocus &&
        typeof previousFocus.focus === "function"
      ) {
        previousFocus.focus();
      } else {
        openBtn.focus();
      }

      drawer.inert = true;
      drawer.setAttribute("aria-hidden", "true");
    }
  }

  openBtn.addEventListener("click", () => toggleMenu(true));

  closeBtn.addEventListener("click", () => toggleMenu(false));

  veil.addEventListener("click", () => toggleMenu(false));

  // Keyboard navigation and focus management.
  shadow.addEventListener("keydown", e => {
    if (!isOpen()) return;

    if (e.key === "Escape") {
      e.preventDefault();
      toggleMenu(false);
      return;
    }

    if (e.key !== "Tab") return;

    const focusable = [
      ...drawer.querySelectorAll("button,a[href]")
    ].filter(el => el.getClientRects().length);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && shadow.activeElement === first) {
      e.preventDefault();
      last.focus();

    } else if (!e.shiftKey && shadow.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Expand and collapse navigation groups.
  shadow.querySelectorAll("[data-group]").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("aria-expanded") !== "true";

      btn.setAttribute("aria-expanded", String(next));

      const target = shadow.getElementById(
        btn.getAttribute("aria-controls")
      );

      if (target) {
        target.classList.toggle("open", next);
      }
    });
  });

  // Close the drawer after selecting a destination.
  shadow.querySelectorAll(".drawer a").forEach(link => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  // Highlight the current navigation section.
  const path = location.pathname.replace(/\/$/, "/index.html");

  const route = path.includes("/bsr-english-assessment/")
    ? "bsr"
    : path.includes("/portal.html")
    ? "oic"
    : path.includes("/courses/")
      ? "courses"
      : path.includes("english-pathway")
        ? "english"
        : path.includes("/iec-cambridge-pathway/")
          ? "cambridge"
          : "home";

  const active = shadow.querySelector(
    `[data-route="${route}"]`
  );

  if (active) {
    active.setAttribute("aria-current", "page");
  }

  // Mount shared navigation.
  document.body.prepend(root);

})();
