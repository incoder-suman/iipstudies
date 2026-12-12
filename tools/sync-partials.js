#!/usr/bin/env node
/* =============================================================================
   Sync shared partials into every page.

   Each page contains marker pairs such as:
       <!-- @include header -->  …generated…  <!-- @end header -->
   This script replaces the content between the markers with partials/<name>.html
   and marks the active navigation item from <body data-page="…">.

   Usage:  node tools/sync-partials.js
   Pages remain plain, deployable HTML — no build step is needed to host them.
   ========================================================================== */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const partialsDir = path.join(root, "partials");
const pages = fs.readdirSync(root).filter((f) => f.endsWith(".html"));

const partials = {};
for (const f of fs.readdirSync(partialsDir)) {
  if (f.endsWith(".html")) partials[path.basename(f, ".html")] = fs.readFileSync(path.join(partialsDir, f), "utf8").trimEnd();
}

let changed = 0;
for (const page of pages) {
  const file = path.join(root, page);
  const src = fs.readFileSync(file, "utf8");
  const pageKey = (src.match(/<body[^>]*data-page="([^"]+)"/) || [])[1];

  const out = src.replace(/<!-- @include (\w+) -->[\s\S]*?<!-- @end \1 -->/g, (m, name) => {
    let body = partials[name];
    if (body === undefined) { console.warn(`  ! ${page}: unknown partial "${name}"`); return m; }
    if (name === "header" && pageKey) {
      body = body.replace(new RegExp(`data-nav="${pageKey}"`), `data-nav="${pageKey}" aria-current="page"`);
    }
    return `<!-- @include ${name} -->\n${body}\n<!-- @end ${name} -->`;
  });

  if (out !== src) { fs.writeFileSync(file, out); changed++; console.log(`  ✓ ${page}`); }
}
console.log(`Synced partials into ${changed} of ${pages.length} page(s).`);
