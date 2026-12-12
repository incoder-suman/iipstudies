/* =============================================================================
   IIPS — Forms (enquiry, contact, certificate verification)
   -----------------------------------------------------------------------------
   • Validates required fields, emails and phone numbers; errors update while
     typing (never on blur, so messages don't shift the layout mid-click).
   • If IIPS.forms.endpoint is set (Formspree / API / CRM webhook) the form is
     POSTed as FormData. Success is shown ONLY on a 2xx response.
   • With no endpoint, NOTHING is claimed as sent: the visitor gets a pre-filled
     WhatsApp message and a click-to-call option instead.
   Markup: <form data-enquiry-form data-wa-intro="…"> with .field wrappers,
   <p class="field__error" id="{inputId}-error"> and <div data-form-status>.
   ========================================================================== */
(function () {
  "use strict";

  const MESSAGES = {
    email: "Please enter a valid email address.",
    tel: "Please enter a valid phone number, including country code.",
    checkbox: "Please tick this box to continue.",
    select: "Please choose an option.",
    default: "Please complete this field.",
  };

  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const isPhone = (v) => { const d = v.replace(/\D/g, ""); return d.length >= 8 && d.length <= 15 && /^[+\d\s()-]+$/.test(v); };

  function labelFor(field) {
    const l = field.labels && field.labels[0];
    return l ? l.textContent.replace("*", "").trim() : field.name;
  }

  function validateField(field) {
    const value = field.type === "checkbox" ? field.checked : field.value.trim();
    let ok = true, key = "default";
    if (field.required && !value) { ok = false; key = field.type === "checkbox" ? "checkbox" : field.tagName === "SELECT" ? "select" : "default"; }
    else if (field.type === "email" && value) { ok = isEmail(value); key = "email"; }
    else if (field.type === "tel" && value) { ok = isPhone(value); key = "tel"; }
    else if (field.minLength > 0 && value && value.length < field.minLength) ok = false;

    const wrapper = field.closest(".field");
    const errorEl = document.getElementById(field.id + "-error");
    if (wrapper) wrapper.classList.toggle("has-error", !ok);
    field.setAttribute("aria-invalid", String(!ok));
    if (errorEl) {
      errorEl.textContent = ok ? "" : (field.dataset.error || MESSAGES[key]);
      if (!ok) field.setAttribute("aria-describedby", errorEl.id);
    }
    return ok;
  }

  function summary(form, fields) {
    const lines = [form.dataset.waIntro || "Hello IIPS, I would like to enquire about a program.", ""];
    fields.forEach((f) => {
      if (f.type === "checkbox" || f.type === "hidden") return;
      const v = f.value.trim();
      if (v) lines.push(`${labelFor(f)}: ${v}`);
    });
    return lines.join("\n");
  }

  function setStatus(el, type, html) {
    el.className = `form-status form-status--${type}`;
    el.innerHTML = html;
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function handoffHtml(text, lead) {
    const wa = window.IIPSData ? window.IIPSData.waUrl(text) : "#";
    const phone = ((window.IIPS && window.IIPS.contact.phones) || [])[0] || { tel: "+919958434654", label: "+91 99584 34654" };
    return `<strong>${lead}</strong>
      Send your details to an advisor on WhatsApp — your message is already written — or call us directly.
      <div class="btn-group">
        <a class="btn btn--whatsapp btn--sm" href="${wa}" target="_blank" rel="noopener"><span>Send on WhatsApp</span></a>
        <a class="btn btn--outline btn--sm" href="tel:${phone.tel}"><span>Call ${phone.label}</span></a>
      </div>`;
  }

  function initForm(form) {
    const status = form.querySelector("[data-form-status]");
    const submit = form.querySelector("[type=submit]");
    const fields = Array.from(form.querySelectorAll("input[name]:not([name=_gotcha]), select[name], textarea[name]"));
    let attempted = false;

    fields.forEach((f) => {
      f.addEventListener(f.tagName === "SELECT" || f.type === "checkbox" ? "change" : "input", () => attempted && validateField(f));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      attempted = true;
      const invalid = fields.filter((f) => !validateField(f));
      if (invalid.length) { invalid[0].focus(); return; }

      const data = new FormData(form);
      if (data.get("_gotcha")) return;            // spam honeypot
      data.append("page", location.pathname);
      if (form.dataset.formName) data.append("form", form.dataset.formName);
      const text = summary(form, fields);

      const cfg = (window.IIPS && window.IIPS.forms) || {};
      if (!cfg.endpoint) {
        setStatus(status, "info", handoffHtml(text, "Online submission isn’t connected yet — your request has not been sent."));
        return;
      }

      submit.disabled = true;
      const original = submit.innerHTML;
      submit.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Sending…</span>';
      try {
        const res = await fetch(cfg.endpoint, { method: cfg.method || "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        attempted = false;
        setStatus(status, "success", `<strong>Thank you — your request has been received.</strong> ${form.dataset.successText || "An IIPS advisor will contact you shortly."}`);
      } catch (err) {
        setStatus(status, "error", handoffHtml(text, "Sorry, your request could not be sent."));
      } finally {
        submit.disabled = false;
        submit.innerHTML = original;
      }
    });
  }

  window.IIPSForms = { init() { document.querySelectorAll("[data-enquiry-form]").forEach(initForm); } };
})();
