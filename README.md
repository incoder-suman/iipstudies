# IIPS — International Institute of Professional Studies

This is a static website built with HTML5, CSS3 and vanilla JavaScript. It uses no framework, and hosting it needs no build step.

**Status:** Design v2 (the premium redesign) covers all 16 pages. Launch waits on the client information listed under "Information needed from IIPS before launch" below.

## Run locally

Any static server works. From this folder, run:

```bash
npx serve .            # or: python -m http.server 8080
```

Then open the URL it prints. Use a server rather than opening the files directly, so that paths, anchors and forms behave as they will in production.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| About | `about.html` |
| Courses (filterable catalogue) | `courses.html` |
| Lean Six Sigma overview (DMAIC, belt pathway, comparison table) | `lean-six-sigma.html` |
| Yellow / Green / Black / Master Black Belt | `yellow-belt.html`, `green-belt.html`, `black-belt.html`, `master-black-belt.html` |
| PMP® Certification Training | `pmp-certification.html` |
| Digital Marketing | `digital-marketing.html` |
| Contact | `contact.html` |
| Verify Certificate (manual request form; no fake lookup) | `verify-certificate.html` |
| Privacy Policy · Terms & Conditions · Disclaimer | `privacy-policy.html`, `terms-and-conditions.html`, `disclaimer.html` |
| Corporate Training (**unlisted**: noindex, not linked, not in the sitemap, until IIPS confirms) | `corporate-training.html` |

Every course page has these sections:

- hero
- overview
- who should attend
- objectives
- curriculum timeline
- learning outcomes
- methodology
- course details: duration, prerequisites, assessment and certification
- FAQs
- a sticky program snapshot with a table of contents
- related courses
- enquiry form, with the course preselected

## Project structure

```
*.html                  16 pages (complete HTML, deployable as-is)
partials/               Shared header, footer and icon sprite (source of truth)
tools/sync-partials.js  Copies partials into every page: node tools/sync-partials.js
data/courses.js         ALL editable business data: contacts, switches, fees, testimonials
assets/css/             style.css (design system) · responsive.css · animations.css (motion)
assets/js/              components · navigation · forms · courses (data bindings) · main
assets/images/          logo/ hero/ about/ courses/ general/  (WebP, sized for use; og-iips.jpg for social sharing)
robots.txt, sitemap.xml, favicon.ico
```

### Editing the shared header and footer
Edit `partials/header.html` or `partials/footer.html`, then run `node tools/sync-partials.js`. Each page keeps a full copy between the `<!-- @include … -->` and `<!-- @end … -->` markers, so every page can be deployed as plain HTML.

### Business switches (`data/courses.js`)
| Switch | Default | Effect |
|---|---|---|
| `flags.showPrices` | `false` | Shows fees on course cards and course pages. "Shared on enquiry" is shown while this is off |
| `flags.showDurations` | `false` | Shows course hours in the same places |
| `flags.showAccreditations` | `false` | Shows accreditation blocks (`data-flag="showAccreditations"`) |
| `forms.endpoint` | `""` | A Formspree or API URL. While it is empty, forms never claim to have been sent; they offer a pre-filled WhatsApp message and a call button instead |
| `testimonials` | `[]` | The testimonials section stays hidden until genuine entries are added |
| `contact.whatsapp.number` | `918851699044` | The number used by every WhatsApp link |

### Connecting the forms
1. Create a form at formspree.io, or use your CRM or API endpoint.
2. Paste the URL into `IIPS.forms.endpoint`.
3. Submissions are POSTed as `FormData`, with `form` (the form's name) and `page` fields added. The success message appears only on a 2xx response. A `_gotcha` honeypot field filters out spam bots.

Three forms use this setup: the enquiry form (on the home, course, contact and corporate pages), the certificate verification request and the corporate enquiry.

### Motion
- All animation uses transform and opacity, so nothing shifts the layout.
- Users who set `prefers-reduced-motion` get a static page.
- The markup hooks are `data-reveal` (with the variants `fade`, `left`, `right`, `scale` and `image`), `data-reveal-group`, `data-observe`, `data-parallax` and `data-depth`.

## Information needed from IIPS before launch

- **Contacts:**
  - Confirm the three +91 numbers.
  - Confirm the UAE numbers (+971 58 594 8643 and +971 58 508 7814).
  - Confirm the correct email inbox. The email links on the live site point to `info@richgconline.com`.
- **WhatsApp:** confirm which number should receive WhatsApp chats. It is currently +91 88516 99044.
- **Accreditation:** send the ISO 9001:2015 certificate (issuing body, number and validity). Also explain the MSME, "ISC" and "UK" logos shown on the current site.
- **Certification:** confirm who issues each certificate, and whether IIPS is a PMI Authorized Training Partner.
- **Fees and durations:** send current prices and hours, and say whether they may be shown publicly. Digital Marketing is listed as both 50 hours and 12h 30min.
- **Curriculum:** confirm the course outlines. They were taken from the current website and are marked `[LIVE-SITE]` in the HTML comments. Also confirm the assessment method for each program.
- **PMP:** confirm the "35 contact hours", mock exam and weekday/weekend claims carried over from the current site.
- **Learning modes per program:** confirm whether classroom training runs in Delhi and in Abu Dhabi.
- **Copy approval:** approve or replace the draft copy:
  - Mission and Vision (home and about pages)
  - the About story
  - the legal pages
- **Testimonials:** send real testimonials, with written permission. The four on the current About page look like theme sample content.
- **Corporate training:** confirm whether it is offered. If it is, link the page and add it to the sitemap.
- **Certificate verification:** confirm whether a lookup system or API exists. For now the page sends a manual request.
- **Student portal:** say whether to keep the `crm.iipstudies.in` link.
- **Domain:** confirm `https://iipstudies.in` as the canonical domain.

## Image credits
Photography comes from [Unsplash](https://unsplash.com) under the Unsplash License, which allows free commercial use. The logo is the IIPS seal from the current iipstudies.in website, recoloured for the web.
