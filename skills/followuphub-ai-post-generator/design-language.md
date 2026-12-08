# FollowUpHub Design Language (posts)

Source of truth: `design-system/followuphub.css` and the homepage (`design-system/index.html`). Posts must look like the website, not like a generic SaaS template.

## Look: tactile editorial

- **Headline:** Instrument Serif, large, tight leading (0.95). The twist goes in *italics* with an accent color.
- **Body:** DM Sans 500. **Tiny labels / UI data:** DM Mono.
- **Background:** one pastel color block per post. Rotate butter, sage, lilac and blue across the series.
- **Contrast pieces:** dark ink (#171916) bands, photo overlays, phone frames.
- **Supporting objects:** soft matte 3D clay in brand colors (see `codex-image-gen.md`).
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

**Working reference:** `reference-posts.html` contains all three formats (photo `.p1`, product `.p2`, big type `.p3`) with the who pill, phone mockup, notification card, dark solution band and CTA ribbon. `.p3` is the best example of continuity: repeated key words, and the hourglass crossing into the band. Copy a block and change the content. Don't rebuild from scratch.

## Layout rules

- One focal point: the problem line is the biggest thing.
- Align all text on one left edge, so the reading line runs straight down.
- The CTA ribbon is the last element, full width at the bottom, with the logo mark. It isn't a button.
- Text never sits on faces or busy areas. Use a gradient behind text on photos.
- Objects, bubbles and UI never touch text. The ribbon never covers the UI payoff (e.g. the "Follow-up set" chip). Check the screenshot.
- At least one visual bridges two sections (e.g. an object dipping into the dark band).
- No animation. Posts are static images.

## Export (tested)

`reference-posts.html#export-N` renders only post N at 540px. Screenshot it at 2× device scale to get an exact 1080×1350 PNG:

```bash
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"   # or msedge.exe
"$CH" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=540,675 --virtual-time-budget=6000 \
  --screenshot="C:\\path\\post-1.png" "file:///E:/path/reference-posts.html#export-1"
```

Use forward slashes in the `--screenshot` path. In Git Bash, a backslash right before a `$variable` stops it from expanding, so every export gets written to one file named literally `$n.png`.
Fonts load from Google Fonts, so the machine needs to be online. Always open the PNG and look at it before delivering.
