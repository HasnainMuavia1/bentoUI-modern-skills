// bentoUI page audit. Paste the whole file into the browser tool's JavaScript runner on the page being checked;
// it returns a JSON report. It only reads the page: it changes nothing.
(() => {
  const vw = window.innerWidth;
  const phone = vw < 768;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && +s.opacity !== 0;
  };
  const label = (el) => {
    const id = el.id ? "#" + el.id : "";
    const cls = typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 3).join(".") : "";
    const txt = (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 40);
    return `${el.tagName.toLowerCase()}${id}${cls}${txt ? ` "${txt}"` : ""}`;
  };
  const report = { url: location.pathname, width: vw, dark: document.documentElement.classList.contains("dark"), issues: [] };
  const add = (rule, items, max = 8) => {
    if (items.length) report.issues.push({ rule, count: items.length, examples: items.slice(0, max) });
  };

  // 1. Satoshi everywhere (body, headings, controls, tables, chart text, overlays).
  const fontTargets = document.querySelectorAll("body, h1, h2, h3, h4, p, label, button, input, select, textarea, th, td, a, [role=dialog], [role=menu], [role=listbox], .recharts-text, svg text, .ProseMirror, [contenteditable=true]");
  const badFont = [];
  fontTargets.forEach((el) => {
    if (!visible(el) && el !== document.body) return;
    const fam = getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase();
    if (fam !== "satoshi") badFont.push(`${label(el)} → ${getComputedStyle(el).fontFamily.split(",")[0]}`);
  });
  add("font-not-satoshi", [...new Set(badFont)]);
  const satoshiLoaded = document.fonts ? [...document.fonts].some((f) => /satoshi/i.test(f.family) && f.status === "loaded") : null;
  if (satoshiLoaded === false) report.issues.push({ rule: "satoshi-not-loaded", count: 1, examples: ["No loaded Satoshi FontFace: check the Fontshare <link> in the root layout"] });

  // 2. Horizontal overflow of the page and of elements past the viewport.
  const se = document.scrollingElement;
  if (se.scrollWidth > vw + 1) add("page-horizontal-scroll", [`scrollWidth ${se.scrollWidth} > viewport ${vw}`]);
  const wide = [];
  document.querySelectorAll("body *").forEach((el) => {
    if (!visible(el)) return;
    const r = el.getBoundingClientRect();
    if (r.right > vw + 2 || r.left < -2) {
      // fine if an ancestor clips it with its own scroll (tables, carousels)
      let p = el.parentElement, clipped = false;
      while (p && p !== document.body) {
        const ox = getComputedStyle(p).overflowX;
        if (ox === "auto" || ox === "scroll" || ox === "hidden" || ox === "clip") { clipped = true; break; }
        p = p.parentElement;
      }
      if (!clipped) wide.push(`${label(el)} (${Math.round(r.left)}→${Math.round(r.right)})`);
    }
  });
  add("element-past-viewport", wide);

  // 3. Text too small (desktop < 12px, phone/touch < 13px) and inputs under 16px on phones (iOS zoom).
  const minText = phone || coarse ? 13 : 12;
  const small = [];
  document.querySelectorAll("body *").forEach((el) => {
    if (!visible(el) || el.closest("svg")) return;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own) return;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < minText - 0.5) small.push(`${label(el)} ${fs}px`);
  });
  add(`text-under-${minText}px`, small);
  if (phone) {
    const zoomy = [...document.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=hidden]), select, textarea")]
      .filter((el) => visible(el) && parseFloat(getComputedStyle(el).fontSize) < 16).map((el) => `${label(el)} ${getComputedStyle(el).fontSize}`);
    add("input-under-16px-on-phone", zoomy);
  }

  // 4. Tap targets under 44px on phones / touch screens.
  if (phone || coarse) {
    const tiny = [];
    document.querySelectorAll("button, a[href], [role=button], [role=tab], [role=menuitem], input[type=checkbox], input[type=radio], select").forEach((el) => {
      if (!visible(el)) return;
      const r = el.getBoundingClientRect();
      // an invisible ::before/::after hit-area extension counts
      const ext = ["::before", "::after"].some((p) => {
        const s = getComputedStyle(el, p);
        return s.content !== "none" && s.position === "absolute" && (parseFloat(s.width) >= 44 || s.inset !== "auto");
      });
      if (!ext && (r.width < 43.5 || r.height < 43.5)) tiny.push(`${label(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
    });
    add("tap-target-under-44px", tiny);
  }

  // 5. Overlapping or clipped text: content taller/wider than its box with overflow visible.
  const clippedText = [];
  document.querySelectorAll("h1, h2, h3, p, span, td, th, label, button").forEach((el) => {
    if (!visible(el)) return;
    const s = getComputedStyle(el);
    if (s.textOverflow === "ellipsis" || s.overflow === "hidden") return;
    if (el.scrollWidth > el.clientWidth + 2 && s.whiteSpace === "nowrap") clippedText.push(label(el));
  });
  add("nowrap-text-overflowing", clippedText);

  // 6. Legacy icons (lucide) still on screen; bento uses Hugeicons.
  const lucide = [...document.querySelectorAll("svg.lucide, svg[class*='lucide-']")].filter(visible)
    .map((s) => [...s.classList].find((c) => c.startsWith("lucide-")) || "lucide");
  add("legacy-lucide-icon", [...new Set(lucide)], 20);

  // 7. Brand names shown as plain text where a logo belongs.
  const brands = /^(shopify|mailchimp|quickbooks|woocommerce|stripe|paypal|slack|github|google|hubspot|xero|zapier|notion)$/i;
  const textLogos = [...document.querySelectorAll("span, div, p, td, a")].filter((el) => {
    if (!visible(el) || el.children.length) return false;
    if (!brands.test(el.textContent.trim())) return false;
    const box = el.parentElement;
    return !(box && box.querySelector("img, svg image, picture"));
  }).map(label);
  add("brand-name-without-logo", textLogos);

  // 8. Dialog radius below the bento scale (modals 24px; phones may use full-screen sheets).
  const dialogs = [...document.querySelectorAll("[role=dialog]")].filter(visible)
    .filter((d) => parseFloat(getComputedStyle(d).borderTopLeftRadius) < 16 && !phone).map((d) => `${label(d)} radius ${getComputedStyle(d).borderTopLeftRadius}`);
  add("dialog-radius-below-bento", dialogs);

  // 9. Images without size or alt.
  const imgs = [...document.querySelectorAll("img")].filter(visible).filter((i) => !i.alt && i.getAttribute("role") !== "presentation").map((i) => i.src.split("/").pop());
  add("img-missing-alt", imgs);

  report.ok = report.issues.length === 0;
  report.summary = report.ok ? "clean" : report.issues.map((i) => `${i.rule}:${i.count}`).join(", ");
  return report;
})();
