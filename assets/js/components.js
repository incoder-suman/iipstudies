/* =============================================================================
   IIPS — Reusable UI components
   Reveal · Parallax · Hero depth · Accordion · Course filter · TOC scrollspy
   Back-to-top · Testimonials · Footer year
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Scroll reveal: [data-reveal], [data-reveal-group], [data-observe] ---------- */
  function initReveal() {
    const items = document.querySelectorAll("[data-reveal], [data-reveal-group], [data-observe]");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    // A fully clipped element (data-reveal="image" starts at clip-path: inset(0 0 100% 0))
    // never counts as intersecting, so image reveals are observed through their parent.
    const targets = new Map();   // observed element -> elements to reveal
    items.forEach((el) => {
      const watch = el.dataset.reveal === "image" && el.parentElement ? el.parentElement : el;
      if (!targets.has(watch)) targets.set(watch, []);
      targets.get(watch).push(el);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        targets.get(entry.target).forEach((el) => el.classList.add("is-revealed"));
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });
    targets.forEach((_, watch) => io.observe(watch));
  }

  /* Scroll parallax: [data-parallax="0.12"] moves at a fraction of scroll speed */
  function initParallax() {
    const els = Array.from(document.querySelectorAll("[data-parallax]"));
    if (!els.length || reduceMotion) return;
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax || 0.1);
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* Hero depth: layers drift with the pointer (desktop, fine pointers only) ---- */
  function initDepth() {
    const scope = document.querySelector("[data-depth-scope]");
    if (!scope || reduceMotion || !finePointer) return;
    const layers = Array.from(scope.querySelectorAll("[data-depth]"));
    let raf;
    scope.addEventListener("pointermove", (e) => {
      const r = scope.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => layers.forEach((l) => {
        const d = parseFloat(l.dataset.depth);
        l.style.transform = `translate3d(${(x * d).toFixed(1)}px, ${(y * d).toFixed(1)}px, 0)`;
      }));
    });
    scope.addEventListener("pointerleave", () => layers.forEach((l) => { l.style.transform = ""; }));
  }

  /* Accordion (single-open, keyboard friendly) ---------------------------------- */
  function initAccordion() {
    document.querySelectorAll("[data-accordion]").forEach((acc) => {
      const triggers = Array.from(acc.querySelectorAll(".accordion__trigger"));
      const setOpen = (btn, open) => {
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", String(open));
        if (panel) panel.classList.toggle("is-open", open);
      };
      triggers.forEach((btn, i) => {
        btn.addEventListener("click", () => {
          const willOpen = btn.getAttribute("aria-expanded") !== "true";
          triggers.forEach((t) => t !== btn && setOpen(t, false));
          setOpen(btn, willOpen);
        });
        btn.addEventListener("keydown", (e) => {
          const map = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: triggers.length - 1 };
          if (!(e.key in map)) return;
          e.preventDefault();
          triggers[(map[e.key] + triggers.length) % triggers.length].focus();
        });
      });
    });
  }

  /* Course filter: [data-filter] chips + [data-category] cards ------------------ */
  function initFilter() {
    const bar = document.querySelector("[data-filter-bar]");
    if (!bar) return;
    const chips = Array.from(bar.querySelectorAll("[data-filter]"));
    const cards = Array.from(document.querySelectorAll("[data-category]"));
    const status = document.querySelector("[data-filter-status]");
    chips.forEach((chip) => {
      const f = chip.dataset.filter;
      const n = f === "all" ? cards.length : cards.filter((c) => c.dataset.category === f).length;
      const count = chip.querySelector(".count");
      if (count) count.textContent = n;
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        let shown = 0;
        cards.forEach((card) => {
          const show = f === "all" || card.dataset.category === f;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            shown++;
            if (!reduceMotion) card.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.16,1,.3,1)", delay: shown * 50, fill: "backwards" });
          }
        });
        if (status) status.textContent = `${shown} program${shown === 1 ? "" : "s"} shown`;
      });
    });
  }

  /* Table-of-contents scrollspy: [data-toc] a[href^="#"] ------------------------- */
  function initToc() {
    const links = Array.from(document.querySelectorAll("[data-toc] a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map();
    links.forEach((a) => { const t = document.querySelector(a.getAttribute("href")); if (t) map.set(t, a); });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.remove("is-active"));
        map.get(e.target).classList.add("is-active");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    map.forEach((_, target) => io.observe(target));
  }

  /* Back to top -------------------------------------------------------------------- */
  function initBackToTop() {
    const btn = document.querySelector("[data-back-to-top]");
    if (!btn) return;
    let ticking = false;
    const update = () => { btn.classList.toggle("is-visible", window.scrollY > 700); ticking = false; };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      const skip = document.querySelector(".skip-link");
      if (skip) skip.focus({ preventScroll: true });
    });
    update();
  }

  /* Testimonials — renders ONLY genuine entries from data/courses.js ------------- */
  function initTestimonials() {
    const section = document.querySelector("[data-testimonials]");
    const track = document.querySelector("[data-testimonials-track]");
    const list = (window.IIPS && window.IIPS.testimonials) || [];
    if (!section || !track || !list.length) return;   // stays hidden
    const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    track.innerHTML = list.map((t) => `
      <figure class="testimonial">
        <blockquote>${esc(t.quote)}</blockquote>
        <figcaption><strong>${esc(t.name)}</strong>${esc([t.role, t.course].filter(Boolean).join(" · "))}</figcaption>
      </figure>`).join("");
    section.hidden = false;
  }

  function setYear() {
    document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  }

  window.IIPSUI = { initReveal, initParallax, initDepth, initAccordion, initFilter, initToc, initBackToTop, initTestimonials, setYear };
})();
