// Layout check for 1080x1350 posts, run in the browser after fonts load.
// Writes its verdict as JSON into <pre id="layout-check">, which
// `chrome --dump-dom` prints. It changes nothing visible.
//
// Rules, in full-size pixels (the page renders at 540 CSS px, x2):
//  1. Gap: every content element ends at least 40 px above the CTA ribbon.
//  2. Nothing content-like runs under the ribbon.
//  3. An image or object never overlaps text (headline, lines, cards).
// Elements that are meant to touch or run under the ribbon (colour panels,
// a background photo, a phone rising from the bottom, a band attached to the
// ribbon) carry data-bleed. Their own children are still checked.
(function () {
  const MIN_GAP = 40; // full-size px
  // Returns (x, y) in viewport CSS px -> the image's alpha (0-255) at that
  // point, undoing the image's CSS transform (rotation, scale) about its
  // centre. Needs Chrome's --allow-file-access-from-files to read file:// pixels.
  function alphaReader(img) {
    const w = img.offsetWidth, h = img.offsetHeight;
    const r = img.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const t = getComputedStyle(img).transform;
    const inv = new DOMMatrix(t === "none" ? undefined : t).inverse();
    let data = null;
    try {
      const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const g = c.getContext("2d"); g.drawImage(img, 0, 0); data = g.getImageData(0, 0, c.width, c.height).data;
    } catch { data = null; }
    return (x, y) => {
      const p = inv.transformPoint(new DOMPoint(x - cx, y - cy));
      const lx = p.x + w / 2, ly = p.y + h / 2;
      if (lx < 0 || ly < 0 || lx >= w || ly >= h) return 0;
      if (!data) return 255;
      const nx = Math.floor(lx * img.naturalWidth / w), ny = Math.floor(ly * img.naturalHeight / h);
      return data[(ny * img.naturalWidth + nx) * 4 + 3];
    };
  }
  function run() {
    const scale = 1080 / document.querySelector(".post").getBoundingClientRect().width;
    const problems = [];
    for (const post of document.querySelectorAll(".post")) {
      const ribbon = post.querySelector(".ribbon");
      if (!ribbon) { problems.push("no CTA ribbon"); continue; }
      const ribbonTop = ribbon.getBoundingClientRect().top;
      const name = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).join(".") : "")
        + (el.textContent.trim() ? ` "${el.textContent.trim().slice(0, 30)}"` : "");
      const visible = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && r.width > 0 && r.height > 0; };
      const content = [...post.querySelectorAll(".in *")].filter((el) =>
        visible(el) && !el.closest(".ribbon") && !el.hasAttribute("data-bleed") && el.id !== "layout-check");
      for (const el of content) {
        const r = el.getBoundingClientRect();
        const gap = (ribbonTop - r.bottom) * scale;
        if (gap < MIN_GAP) problems.push(`${name(el)} ends ${Math.round(gap)} px above the ribbon (need ${MIN_GAP})`);
      }
      // 4. Alignment: texts side by side in one row (a flex or grid row, such
      // as "Your team | measured, not guessed" or a chat header) share a
      // centre line. Only single-line texts are compared.
      const ALIGN = 2; // full-size px: a 4 px offset is already visible
      const lineBoxes = (node) => {
        const range = document.createRange(); range.selectNodeContents(node);
        return [...range.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
      };
      const singleLine = (node) => {
        const rects = lineBoxes(node); if (!rects.length) return null;
        const top = Math.min(...rects.map((r) => r.top)), bottom = Math.max(...rects.map((r) => r.bottom));
        // More than one line (wrapped, or a label with a second line under it):
        // taller than 1.4 of its shortest line box.
        const lineHeight = Math.min(...rects.map((r) => r.height));
        if (bottom - top > lineHeight * 1.4) return null;
        return { top, bottom, mid: (top + bottom) / 2 };
      };
      for (const row of content) {
        const display = getComputedStyle(row).display;
        const isRow = /grid/.test(display) || (/flex/.test(display) && !/column/.test(getComputedStyle(row).flexDirection));
        if (!isRow) continue;
        // A row aligned on the baseline (a small timestamp beside larger text)
        // is aligned on purpose; centres of different sizes differ there.
        if (/baseline/.test(getComputedStyle(row).alignItems)) continue;
        const items = [...row.childNodes]
          .filter((n) => (n.nodeType === 3 && n.textContent.trim()) || (n.nodeType === 1 && visible(n) && n.textContent.trim() && n.tagName !== "IMG"))
          .map((n) => ({ n, box: singleLine(n) }))
          .filter((i) => i.box);
        for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
          const a = items[i].box, b = items[j].box;
          const overlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (overlap <= 0) continue; // different rows of a grid
          const off = Math.abs(a.mid - b.mid) * scale;
          if (off > ALIGN) problems.push(`in ${name(row).slice(0, 40)}, "${items[i].n.textContent.trim().slice(0, 20)}" and "${items[j].n.textContent.trim().slice(0, 20)}" are ${Math.round(off)} px off one line (max ${ALIGN})`);
        }
      }
      const hasText = (el) =>[...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      const texts = content.filter(hasText);
      const MARGIN = 8 / scale; // full-size px kept clear around each line of text
      const objects = [...post.querySelectorAll("img")].filter(visible);
      for (const img of objects) {
        // A profile photo inside a card sits next to its own label, as in any
        // app: it fails only on a real overlap, without the clear margin.
        const margin = img.hasAttribute("data-ui") ? 0 : MARGIN;
        const alpha = alphaReader(img);
        const a = img.getBoundingClientRect();
        for (const t of texts) {
          // The words' own line boxes, not the element's box: a block
          // headline is full width even where its short last line ends.
          const lines = [...t.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).flatMap((n) => {
            const range = document.createRange(); range.selectNodeContents(n); return [...range.getClientRects()];
          });
          const touches = lines.some((line) => {
            const box = { left: Math.max(a.left, line.left - margin), right: Math.min(a.right, line.right + margin), top: Math.max(a.top, line.top - margin), bottom: Math.min(a.bottom, line.bottom + margin) };
            if (box.left >= box.right || box.top >= box.bottom) return false;
            // Look at the painted pixels only: a PNG's transparent corners are
            // not the object. Without pixel access, the whole box counts.
            for (let y = box.top; y <= box.bottom; y += 1) for (let x = box.left; x <= box.right; x += 1) if (alpha(x, y) > 40) return true;
            return false;
          });
          if (touches) problems.push(`image ${img.getAttribute("src")} touches ${name(t)}`);
        }
      }
    }
    const pre = document.createElement("pre");
    pre.id = "layout-check";
    pre.style.display = "none";
    pre.textContent = JSON.stringify({ ok: problems.length === 0, problems });
    document.body.appendChild(pre);
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(run, 300));
})();
