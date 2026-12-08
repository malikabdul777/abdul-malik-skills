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
| Hook | 9–10.5cqw serif |
| Giant number | up to 56cqw |
| Supporting sentence | 3.5cqw |
| Sign-off | 2.8cqw |
| UI text | 2.4–2.9cqw |

**Working reference:** `reference-posts.html` contains all three formats (photo `.p1`, product `.p2`, big type `.p3`) plus the sign-off, phone mockup, notification card and dark band. Copy a block and change the content. Don't rebuild from scratch.

## Layout rules

- One focal point. The hook is the biggest thing, unless the format is big type, where the number is.
- Text never sits on faces or busy areas. Use a gradient behind text on photos.
- Objects and UI never cover text or the sign-off. Check the screenshot.
- No CTA buttons. The sign-off says who it's from, not what to click.
- No animation. Posts are static images.

## Export (tested)

`reference-posts.html#export-N` renders only post N at 540px. Screenshot it at 2× device scale to get an exact 1080×1350 PNG:

```bash
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"   # or msedge.exe
"$CH" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=540,675 --virtual-time-budget=6000 \
  --screenshot="C:\\path\\post-1.png" "file:///E:/path/reference-posts.html#export-1"
```

Fonts load from Google Fonts, so the machine needs to be online. Always open the PNG and look at it before delivering.
