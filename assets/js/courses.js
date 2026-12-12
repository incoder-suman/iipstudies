/* =============================================================================
   IIPS — Data bindings
   Applies the switches and contact details from data/courses.js to the page.
   ========================================================================== */
(function () {
  "use strict";

  const D = window.IIPS || {};
  const flags = D.flags || {};

  /* Course facts (duration / fee) — only when the owner has switched them on */
  function renderCourseFacts() {
    if (!flags.showPrices && !flags.showDurations) return;
    const byId = Object.fromEntries((D.courses || []).map((c) => [c.id, c]));
    document.querySelectorAll("[data-course-facts]").forEach((dl) => {
      const c = byId[dl.dataset.courseFacts];
      if (!c) return;
      const rows = [];
      if (flags.showDurations && c.duration) rows.push(["Duration", "i-clock", c.duration]);
      if (flags.showPrices && c.price) rows.push(["Fee", "i-tag", c.price]);
      dl.innerHTML = rows.map(([label, icon, value]) =>
        `<div><dt><svg class="icon" aria-hidden="true"><use href="#${icon}"/></svg><span class="visually-hidden">${label}</span></dt><dd>${value}</dd></div>`
      ).join("");
    });
  }

  /* Generic feature flags: <el data-flag="showAccreditations" hidden> */
  function applyFlags() {
    document.querySelectorAll("[data-flag]").forEach((el) => {
      if (flags[el.dataset.flag]) el.hidden = false;
    });
    /* <el data-unless-flag="showPrices"> — placeholder rows hidden once real data is switched on */
    document.querySelectorAll("[data-unless-flag]").forEach((el) => {
      if (flags[el.dataset.unlessFlag]) el.hidden = true;
    });
  }

  /* WhatsApp links pick up the number + greeting from the data file */
  function waUrl(text) {
    const wa = (D.contact && D.contact.whatsapp) || {};
    const num = String(wa.number || "").replace(/\D/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(text || wa.message || "")}`;
  }
  function bindWhatsApp() {
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      a.href = waUrl(a.dataset.waText);
    });
  }

  /* Mobile "Enquire" goes to the on-page form when one exists */
  function bindEnquireLinks() {
    if (!document.getElementById("enquiry-form")) return;
    document.querySelectorAll("[data-enquire-link]").forEach((a) => { a.href = "#enquiry-form"; });
  }

  /* Pre-select a course: ?course=green-belt, or data-default-course on the select */
  function preselectCourse() {
    const select = document.querySelector("[data-course-select]");
    if (!select) return;
    const param = new URLSearchParams(location.search).get("course") || select.dataset.defaultCourse;
    if (!param) return;
    const course = (D.courses || []).find((c) => c.id === param);
    const name = course ? course.name : param;
    const opt = Array.from(select.options).find((o) => o.value === name || o.text === name);
    if (opt) select.value = opt.value;
  }

  window.IIPSData = {
    waUrl,
    init() { applyFlags(); renderCourseFacts(); bindWhatsApp(); bindEnquireLinks(); preselectCourse(); },
  };
})();
