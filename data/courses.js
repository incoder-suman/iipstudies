/* =============================================================================
   IIPS — CENTRAL EDITABLE BUSINESS DATA
   -----------------------------------------------------------------------------
   This is the single place to update contact details, feature switches,
   course fees, durations and testimonials.

   STATUS KEY used in comments below:
     [CONFIRMED]   supplied in the project brief by the site owner
     [LIVE-SITE]   copied from the current iipstudies.in website, NOT re-confirmed
     [PENDING]     waiting for client confirmation — kept switched off

   Anything marked [LIVE-SITE] or [PENDING] must be confirmed by IIPS before
   its "show" switch is turned on.
   ========================================================================== */

window.IIPS = {
  site: {
    name: "International Institute of Professional Studies",
    shortName: "IIPS",
    tagline: "Your Gateway to Growth & Excellence!",
    url: "https://iipstudies.in" /* [PENDING] confirm final production domain */,
  },

  contact: {
    /* [CONFIRMED] numbers from the project brief */
    phones: [
      { label: "+91 99584 34654", tel: "+919958434654" },
      { label: "+91 88516 99044", tel: "+918851699044" },
      { label: "+91 99584 32767", tel: "+919958432767" },
    ],

    /* [PENDING] UAE numbers shown on the live site — not in the brief.
       Set show:true only after IIPS confirms them. */
    uaePhones: {
      show: false,
      items: [
        { label: "+971 58 594 8643", tel: "+971585948643" },
        { label: "+971 58 508 7814", tel: "+971585087814" },
      ],
    },

    /* [PENDING] Emails on the live site link to a third-party domain
       (info@richgconline.com). Confirm the correct inbox before enabling. */
    email: { show: false, address: "info@iipstudies.in" },

    /* WhatsApp: digits only, country code first, no "+" (wa.me format).
       Default uses the only number present in BOTH the brief and live site. */
    whatsapp: {
      number: "918851699044",
      message: "Hello IIPS, I would like to know more about your training programs.",
    },

    offices: [
      { city: "Abu Dhabi", country: "United Arab Emirates", type: "Head Office",
        address: "Dar Al Salam 6, Liwa Street Corniche, Abu Dhabi, UAE" /* [LIVE-SITE] */ },
      { city: "New Delhi", country: "India", type: "Branch Office",
        address: "H.No 180, Vipin Garden, Uttam Nagar, New Delhi 110059, India" /* [LIVE-SITE] */ },
    ],

    /* [LIVE-SITE] profiles linked from the current website */
    social: [
      { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/company/106091811" },
      { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/InternationalInstituteOfProfessionalStudie/" },
      { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/iips_official_uae/" },
      { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/@iips_official" },
      { name: "X", icon: "x", url: "https://x.com/Iipsofficial8" },
    ],
  },

  /* Feature switches ---------------------------------------------------------- */
  flags: {
    showPrices: false,          /* [PENDING] fees are live-site listings, not confirmed offers */
    showDurations: false,       /* [PENDING] durations are live-site listings */
    showAccreditations: false,  /* [PENDING] needs ISO / MSME documents from IIPS */
    showCorporateTraining: false,
  },

  /* Form integration ------------------------------------------------------------
     Paste a Formspree endpoint (https://formspree.io/f/xxxxxxx) or your own API
     URL. While empty, forms validate and then offer WhatsApp / phone hand-off —
     they never pretend that an enquiry was submitted. */
  forms: {
    endpoint: "",
    method: "POST",
  },

  /* Testimonials ----------------------------------------------------------------
     Add ONLY genuine, permission-approved testimonials. The section stays
     hidden on the website while this list is empty.
     Example:
     { name: "Full Name", role: "Job title, Company", course: "Green Belt",
       quote: "Their words, unedited." } */
  testimonials: [],

  /* Courses ---------------------------------------------------------------------
     price / duration values are [LIVE-SITE] listings — hidden while the flags
     above are false. */
  courses: [
    { id: "lean-six-sigma", name: "Lean Six Sigma", category: "Quality & Process Excellence",
      url: "lean-six-sigma.html", duration: "50 hours", price: "AED 2,000" },
    { id: "yellow-belt", name: "Lean Six Sigma Yellow Belt", category: "Lean Six Sigma",
      url: "yellow-belt.html", duration: "20 hours", price: "AED 999" },
    { id: "green-belt", name: "Lean Six Sigma Green Belt", category: "Lean Six Sigma",
      url: "green-belt.html", duration: "35 hours", price: "AED 1,500" },
    { id: "black-belt", name: "Lean Six Sigma Black Belt", category: "Lean Six Sigma",
      url: "black-belt.html", duration: "95 hours", price: "AED 2,500" },
    { id: "master-black-belt", name: "Lean Six Sigma Master Black Belt", category: "Lean Six Sigma",
      url: "master-black-belt.html", duration: "35 hours", price: "AED 3,000" },
    { id: "pmp", name: "PMP Certification Training", category: "Project Management",
      url: "pmp-certification.html", duration: "35 hours", price: "AED 1,000" },
    { id: "digital-marketing", name: "Digital Marketing", category: "Marketing",
      url: "digital-marketing.html",
      duration: "50 hours" /* live site also shows "12h 30min" — conflict, confirm */,
      price: "AED 1,500" },
  ],

  /* [LIVE-SITE] learning modes referenced on the current website */
  learningModes: ["Instructor-led classes", "Online learning", "Live sessions", "Weekday & weekend batches"],
};
