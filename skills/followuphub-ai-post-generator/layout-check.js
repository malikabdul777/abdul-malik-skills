// Layout check for 1080x1350 posts, run in the browser after fonts load.
// Writes its verdict as JSON into <pre id="layout-check">, which
// `chrome --dump-dom` prints. It changes nothing visible.
//
// Rules, in full-size pixels (the page renders at 540 CSS px, x2):
//  1. Gap: every content element ends at least 40 px above the CTA ribbon.
//  2. Nothing content-like runs under the ribbon.
//  3. An image or object never overlaps text (headline, lines, cards).
//  4. Texts side by side in one row share a centre line.
//  5. No card, chip, panel or other text is painted over a line of text.
//  6. Every dot on a timeline's line is centred on that line.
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
      // Content is everything in the post's .in layer, as in the reference
      // posts. A post built without one is checked whole: everything in .post
      // except the ribbon and the wrappers that hold it. (Without this, a post
      // with no .in passed every rule below unchecked.)
      const layer = post.querySelector(".in");
      const content = [...(layer || post).querySelectorAll("*")].filter((el) =>
        visible(el) && !el.closest(".ribbon") && !el.contains(ribbon) && !el.hasAttribute("data-bleed") && el.id !== "layout-check");
      for (const el of content) {
        // An <svg> is measured by the shapes it draws, which are checked one by
        // one: a full-post svg that draws one line is not content to its edges.
        if (el instanceof SVGSVGElement) continue;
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
        const left = Math.min(...rects.map((r) => r.left)), right = Math.max(...rects.map((r) => r.right));
        return { top, bottom, mid: (top + bottom) / 2, midX: (left + right) / 2 };
      };
      // A tilted card (transform: rotate) tilts its rows too: a label and its
      // value on one line then sit at different heights on screen. Measure
      // them in the card's own frame: the rotation of the row and every
      // ancestor up to the post, undone about the page origin.
      const tiltOf = (el) => {
        let angle = 0;
        for (let node = el; node && node !== post.parentElement; node = node.parentElement) {
          const t = getComputedStyle(node).transform;
          if (t && t !== "none") { const m = new DOMMatrix(t); angle += Math.atan2(m.b, m.a); }
        }
        return angle;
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
        const tilt = tiltOf(row), cos = Math.cos(tilt), sin = Math.sin(tilt);
        // Centre height in the row's own frame (unchanged when nothing is tilted).
        const level = (box) => -box.midX * sin + box.mid * cos;
        for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
          const a = items[i].box, b = items[j].box;
          const off = Math.abs(level(a) - level(b)) * scale;
          // Different rows of a grid: the two texts do not share any height.
          const half = ((a.bottom - a.top) + (b.bottom - b.top)) / 2 * Math.abs(cos);
          if (off / scale >= half) continue;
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
      // 5. Covered text: no card, chip, panel or other text is painted over a
      // line of text. The browser's hit test gives the elements stacked at a
      // point, top first; anything above the text that paints there (a
      // background, its own words, an SVG shape) hides part of it. Images are
      // left to rule 3, which reads their pixels. pointer-events is forced on
      // for the test so an overlay with pointer-events:none still counts.
      const force = document.createElement("style");
      force.textContent = ".post, .post * { pointer-events: auto !important; }";
      document.head.appendChild(force);
      const lineRects = (el) => [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).flatMap((n) => {
        const range = document.createRange(); range.selectNodeContents(n); return [...range.getClientRects()];
      });
      const inside = (rects, x, y) => rects.some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
      const paints = (el, x, y) => {
        const s = getComputedStyle(el);
        if (s.visibility === "hidden" || Number(s.opacity) === 0) return false;
        if (el.tagName === "IMG" || el instanceof SVGSVGElement) return false; // rule 3; an svg is drawn by its shapes
        if (el instanceof SVGElement) return el instanceof SVGGeometryElement || el instanceof SVGTextContentElement;
        if (s.backgroundImage !== "none") return true;
        const bg = s.backgroundColor.match(/[\d.]+/g);
        if (bg && (bg.length < 4 ? 1 : Number(bg[3])) * Number(s.opacity) > 0.35) return true;
        return hasText(el) && inside(lineRects(el), x, y);
      };
      // An inline child (an <em> in a headline) is part of the text, not over it.
      const ownText = (hit, t) => hit === t || (t.contains(hit) && /^inline/.test(getComputedStyle(hit).display) && getComputedStyle(hit).position === "static");
      for (const t of texts) {
        let cover = null;
        for (const line of lineRects(t)) {
          if (line.width < 2 || line.height < 2) continue;
          const xs = []; for (let x = line.left + 1; x < line.right - 1; x += 3) xs.push(x);
          for (const x of xs) for (const y of [line.top + line.height * 0.3, line.top + line.height * 0.5, line.top + line.height * 0.7]) {
            const stack = document.elementsFromPoint(x, y);
            const at = stack.findIndex((hit) => ownText(hit, t));
            if (at < 0) continue; // off screen, or the text is not hit here: no verdict
            const above = stack.slice(0, at).find((hit) => !ownText(hit, t) && paints(hit, x, y));
            if (above) { cover = above; break; }
          }
          if (cover) break;
        }
        if (cover) problems.push(`${name(cover).slice(0, 50)} covers part of ${name(t)}`);
      }
      force.remove();
      // 6. Timeline dots: a dot that sits on a timeline's line is centred on
      // it. The line and the dots are usually ::before boxes placed by two
      // separate offsets (the line from the card, each dot from its step),
      // which drift apart by a few px. Lines and dots are found by shape: a
      // line is a thin bar, a dot a small round box near it.
      const DOT_ALIGN = 2; // full-size px
      const shapes = [];
      const tag = (el) => el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).join(".") : "");
      const positioned = (el) => { let cb = el; while (cb && cb !== post && getComputedStyle(cb).position === "static") cb = cb.parentElement; return cb; };
      const transformed = (el) => { for (let a = el; a && a !== post; a = a.parentElement) if (getComputedStyle(a).transform !== "none") return true; return false; };
      const painted = (s) => {
        const bg = s.backgroundColor.match(/[\d.]+/g);
        return s.backgroundImage !== "none" || (bg && (bg.length < 4 || Number(bg[3]) > 0)) || parseFloat(s.borderTopWidth) > 0;
      };
      const addShape = (label, s, box) => {
        if (!box || !(box.width > 0) || !(box.height > 0) || !painted(s)) return;
        const radius = parseFloat(s.borderTopLeftRadius);
        const round = /%$/.test(s.borderTopLeftRadius) ? radius >= 40 : radius >= Math.min(box.width, box.height) / 2 - 1;
        shapes.push({ label, round, ...box, cx: box.left + box.width / 2, cy: box.top + box.height / 2 });
      };
      for (const el of content) {
        if (el instanceof SVGElement || transformed(el)) continue;
        addShape(tag(el), getComputedStyle(el), el.getBoundingClientRect());
        for (const which of ["::before", "::after"]) {
          const s = getComputedStyle(el, which);
          if (s.content === "none" || s.content === "normal" || s.display === "none" || s.position !== "absolute") continue;
          const cb = positioned(el); if (!cb) continue;
          const r = cb.getBoundingClientRect();
          const left = parseFloat(s.left), top = parseFloat(s.top), width = parseFloat(s.width), height = parseFloat(s.height);
          if ([left, top, width, height].some(Number.isNaN)) continue;
          const x = r.left + cb.clientLeft + left, y = r.top + cb.clientTop + top;
          addShape(`${tag(el)}${which}`, s, { left: x, top: y, width, height, right: x + width, bottom: y + height });
        }
      }
      const px = (n) => n / scale; // full-size px to CSS px
      const isDot = (d) => d.round && d.width >= px(8) && d.width <= px(60) && Math.abs(d.width - d.height) <= px(2);
      for (const line of shapes) {
        const vertical = line.width <= px(16) && line.height >= px(80) && line.height >= line.width * 6;
        const horizontal = line.height <= px(16) && line.width >= px(80) && line.width >= line.height * 6;
        if (!vertical && !horizontal) continue;
        for (const dot of shapes.filter(isDot)) {
          // On the line: within its length, and near enough across it that the
          // dot is meant to sit on it (a dot more than its own width away is
          // something else, such as an icon in the next column).
          const along = vertical ? dot.cy >= line.top - dot.height / 2 && dot.cy <= line.bottom + dot.height / 2 : dot.cx >= line.left - dot.width / 2 && dot.cx <= line.right + dot.width / 2;
          const off = Math.abs(vertical ? dot.cx - line.cx : dot.cy - line.cy) * scale;
          if (!along || off > Math.max(dot.width, dot.height) * scale) continue;
          if (off > DOT_ALIGN) problems.push(`timeline dot ${dot.label} is ${Math.round(off)} px off the centre of its line ${line.label} (max ${DOT_ALIGN}); place line and dots from one shared x`);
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
