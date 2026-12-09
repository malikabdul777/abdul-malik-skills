# FollowUpHub Design Language (posts)

Source of truth: `design-system/followuphub.css` and the homepage (`design-system/index.html`). Posts must look like the website, not like a generic SaaS template.

## Look: tactile editorial

- **Headline:** Instrument Serif, large, tight leading (0.95). The twist goes in *italics* with an accent color.
- **Body:** DM Sans 500. **Tiny labels / UI data:** DM Mono.
- **Colour field:** one per post, chosen from the colour fields below and checked against the series log.
- **Contrast pieces:** dark ink (#171916) bands, photo overlays, phone frames.
- **Supporting objects:** in one of the prop styles in `codex-image-gen.md` (clay, paper cut-out, real object, glossy 3D), always in brand colours.
- **Proof:** product UI (phone chat, notification card, activity feed) with realistic example content.

## Tokens

| Token | Hex | Use |
|---|---|---|
| ivory | #f7f7f2 | Cards, phone screen, text on dark |
| ink | #171916 | Text, bands, phone frame |
| forest | #29472c | Accent text, AI chat bubbles, italics on light |
| sage | #d6edc7 | Post background |
| butter | #f7e69b | Post background, outcome chips, italics on dark |
| lilac | #e9dff4 | Post background |
| blue | #e0eaf4 | Post background, avatars |

Fonts (Google Fonts): `Instrument Serif` (regular and italic), `DM Sans` (400–700), `DM Mono` (400/500).

## Canvas

- **Size:** 1080×1350 (4:5, the format that takes up the most space in the LinkedIn feed).
- **Build:** HTML. Give `.post` the style `container-type:inline-size` and size everything in `cqw` (1cqw = 10.8px at full size), so the preview and the export match exactly.
- **Type scale:**

| Element | Size |
|---|---|
| Padding | 7cqw |
| Who pill (`.aud`) | 2.5cqw mono caps |
| Problem line | 8.6–10cqw serif (big type: number 21cqw + italic line 9.6cqw) |
| Solution line (dark band `.resolve .serif`) | 8.4cqw serif, the second half in italic butter |
| Supporting sentence | 3.5cqw |
| CTA ribbon (`.ribbon`) | 2.7cqw sans 600 + "Link in comments ↓" in 2.4cqw mono |
| UI text | 2.4–2.9cqw |

**Examples, not templates:** `reference-posts.html` shows the finish to aim for in a few formats (photo, product, big type, before/after, timeline). Reuse its CSS pieces (`.aud` pill, `.ribbon`, `.phone`, `.toast`, `.resolve` band, type scale), but compose each post's layout fresh from its format recipe in `SKILL.md`. A post that is a reference block with only the words changed is a red flag.

## Colour fields

Pick one per post. The palette stays the same; how it is used changes.

| Field | Build |
|---|---|
| Pastel | One full-bleed pastel: butter, sage, lilac or blue |
| Ivory | Ivory canvas with ink text; colour comes from the image or proof |
| Deep forest | Full-bleed forest #29472c with ivory text and butter italics |
| Ink | Full-bleed ink #171916, for big-type and night stories |
| Split | Two fields meeting at a straight or angled seam (e.g. lilac top, ink bottom; ivory left, sage right) |
| Photo | The photo is the field; a gradient behind the text |

## Placement options

Don't put the proof in the same spot every time. Each proof device has a few allowed places; pick one the last post didn't use.

| Proof | Allowed placements |
|---|---|
| Notification card | Next to the phone in the photo · top right under the headline · overlapping the seam of a split |
| Phone mockup | Bottom right, cut off by the ribbon · bottom left with the text on the right · centred and tilted 4–8° |
| CRM / record card | Right column · lower half full width · fanned stack of 2–3 cards |
| Object | Crossing into a band · resting on the ribbon · in the headline's empty corner |

The headline block can sit top-left, bottom-left above the ribbon, or in a left column; the reading line stays on one left edge.

## Layout rules

- One focal point: the problem line is the biggest thing.
- Align all text on one left edge, so the reading line runs straight down.
- The CTA ribbon is the last element, full width at the bottom, with the logo mark. It isn't a button.
- Text never sits on faces or busy areas. Use a gradient behind text on photos.
- Objects, bubbles and UI never touch text. The ribbon never covers the UI payoff (e.g. the "Follow-up set" chip). Check the screenshot.
- Leave at least **40 px** (at full size) between the lowest card, line or object and the CTA ribbon. A stack that ends flush on the ribbon reads as cut off. Panels, background photos and a phone rising from the bottom may meet the ribbon on purpose: mark them `data-bleed` (their contents are still checked).
- In a row that holds a photo or icon next to text (a chat header, an inbox row, a team row), centre everything vertically (`align-items:center`). Texts side by side in one row share one centre line.
- At least one visual bridges two sections (e.g. an object dipping into the dark band).
- No animation. Posts are static images.

## Export (tested)

`reference-posts.html#export-N` renders only post N at 540px. Screenshot it at 2× device scale to get an exact 1080×1350 PNG:

```bash
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"   # or msedge.exe
"$CH" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=540,675 --virtual-time-budget=6000 \
  --screenshot="E:/path/post-1.png" "file:///E:/path/reference-posts.html#export-1"
```

Use forward slashes in the `--screenshot` path. In Git Bash, a backslash right before a `$variable` stops it from expanding, so every export gets written to one file named literally `$n.png`.
Fonts load from Google Fonts, so the machine needs to be online. Always open the PNG and look at it before delivering.

## Layout check (run on every post)

Placement is done by hand with fixed positions, so a card can drift onto the ribbon or an object onto a headline without anyone noticing. `layout-check.js` measures it. Add it to the page after the post:

```html
<script src="layout-check.js"></script>
```

and read its verdict from the same page:

```bash
"$CH" --headless=new --disable-gpu --allow-file-access-from-files --window-size=540,675 \
  --virtual-time-budget=6000 --dump-dom "file:///E:/path/page-1.html#export" \
  | sed -n 's#.*<pre id="layout-check"[^>]*>\(.*\)</pre>.*#\1#p'
# {"ok":true,"problems":[]}
# {"ok":false,"problems":["div.nt \"9:40 ...\" ends 9 px above the ribbon (need 40)"]}
```

It fails a post when:
- any element (other than `data-bleed` ones) ends less than 40 px above the ribbon, or runs under it;
- the painted pixels of an image or object come within 8 px of a line of text. It reads the PNG's alpha, so transparent corners don't count; `--allow-file-access-from-files` lets it read local files.
- a card, chip, panel or another text is painted over a line of text, even partly (a status chip tucked under the next message card). Only elements that paint there count: a background of 35% opacity or more, a background image, their own words, or an SVG shape. An empty wrapper or a faint tint above the text does not, and neither does an `<em>` inside a headline. Images are left to the alpha rule above.
- two single-line texts side by side in one row (a flex or grid row) sit more than 2 px off one centre line. A label with a second line under it is not compared, and neither is a row aligned on the baseline on purpose (`align-items:baseline`, e.g. a small timestamp beside larger text), so check those rows by eye.

It checks the post's `.in` layer when there is one, as in the reference posts; a post without `.in` is checked whole, except the ribbon. An `<svg>` counts by the shapes it draws, not its box, so a full-post svg that draws one connector line is fine.

A profile photo marked `data-ui` may sit right next to its own label, as in any app; it fails only on a real overlap. Other images keep the 8 px margin.

The script adds only a hidden `<pre>`, so the screenshot is unchanged. Fix every failure before export; don't loosen the numbers to make a post pass.
