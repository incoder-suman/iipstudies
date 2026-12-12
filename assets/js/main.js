/* =============================================================================
   IIPS — Entry point (loaded last, all scripts are deferred)
   ========================================================================== */
(function () {
  "use strict";
  const run = (fn) => { try { fn(); } catch (err) { console.error("[IIPS]", err); } };

  run(() => window.IIPSData && window.IIPSData.init());
  run(() => window.IIPSNav && window.IIPSNav.init());
  run(() => window.IIPSForms && window.IIPSForms.init());
  const ui = window.IIPSUI;
  if (ui) {
    [ui.initAccordion, ui.initFilter, ui.initToc, ui.initTestimonials, ui.initBackToTop,
     ui.setYear, ui.initParallax, ui.initDepth, ui.initReveal].forEach((fn) => run(fn));
  }
})();
