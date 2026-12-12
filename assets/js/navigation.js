/* =============================================================================
   IIPS — Header states, mega menu & mobile navigation
   Header: transparent over the hero → solid (white) once scrolled, or whenever
   a menu is open. Also drives the scroll-progress bar and mobile contact bar.
   ========================================================================== */
(function () {
  "use strict";

  const DESKTOP = window.matchMedia("(min-width: 1081px)");
  const header = document.querySelector("[data-header]");
  const state = { menuOpen: false, megaOpen: false };

  function paintHeader() {
    if (!header) return;
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    header.classList.toggle("is-solid", y > 10 || state.menuOpen || state.megaOpen);
  }

  function initHeader() {
    if (!header) return;
    const progress = header.querySelector("[data-scroll-progress]");
    const mobileBar = document.querySelector("[data-mobile-cta]");
    let ticking = false;
    const update = () => {
      paintHeader();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      if (mobileBar) mobileBar.classList.toggle("is-visible", window.scrollY > 420);
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function initMegaMenu() {
    const item = document.querySelector("[data-mega]");
    if (!item) return;
    const btn = item.querySelector("button");
    let closeTimer;

    const open = () => { clearTimeout(closeTimer); item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); state.megaOpen = DESKTOP.matches; paintHeader(); };
    const close = () => { item.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); state.megaOpen = false; paintHeader(); };

    btn.addEventListener("click", () => (item.classList.contains("is-open") ? close() : open()));
    item.addEventListener("mouseenter", () => { if (DESKTOP.matches) open(); });
    item.addEventListener("mouseleave", () => { if (DESKTOP.matches) closeTimer = setTimeout(close, 180); });
    item.addEventListener("focusout", (e) => { if (DESKTOP.matches && !item.contains(e.relatedTarget)) close(); });
    document.addEventListener("click", (e) => { if (DESKTOP.matches && !item.contains(e.target)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && item.classList.contains("is-open")) { close(); btn.focus(); } });
    DESKTOP.addEventListener("change", close);
  }

  function initMobileNav() {
    const burger = document.querySelector("[data-burger]");
    const nav = document.getElementById("site-nav");
    if (!burger || !nav) return;

    const setOpen = (open) => {
      state.menuOpen = open;
      paintHeader();
      if (open && header) nav.style.setProperty("--nav-top", Math.max(0, header.getBoundingClientRect().bottom) + "px");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    burger.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); burger.focus(); } });
    DESKTOP.addEventListener("change", (e) => { if (e.matches) setOpen(false); });
  }

  window.IIPSNav = { init() { initHeader(); initMegaMenu(); initMobileNav(); } };
})();
