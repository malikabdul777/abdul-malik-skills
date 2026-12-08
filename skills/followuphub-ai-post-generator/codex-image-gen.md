# Image generation with Codex CLI (from Claude Code)

Codex CLI has a built-in image generation tool. Claude Code drives it headlessly with `codex exec`. Tested with codex-cli 0.167.1.

## Check it's available

```bash
codex --version
codex features list | grep image_generation   # must say: stable  true
```

## Generate one image

```bash
OUT="C:/path/to/assets"        # an empty folder for outputs
codex exec --skip-git-repo-check -s workspace-write -C "$OUT" \
  "Use your built-in image generation tool to create ONE image, then save the final PNG \
in the current working directory as exactly 'NAME.png'. Write no other files. Image: <PROMPT>" \
  > "$OUT/NAME.log" 2>&1
```

- `-C` sets the working folder. `-s workspace-write` lets Codex save the file there.
- Each image takes about 1–3 minutes. Run several in parallel with `&` and then `wait` (use a Bash timeout of 600000 ms).
- The log in `NAME.log` shows what Codex did if a file is missing.

## Transparent 3D objects (supporting assets)

Ask for transparency explicitly. Never cut a background out afterwards: flood-fill cutouts leave white halos or eat pale parts of the object.

> Use your built-in image generation tool to create ONE image with a fully TRANSPARENT background (alpha channel, use the transparent background option)…
> Image: a chunky 3D clay **[object that stands for the idea]**. Premium soft 3D clay render, matte tactile material, rounded chunky forms, gentle studio lighting. Palette strictly: sage #d6edc7, deep forest #29472c, butter #f7e69b, pale blue #e0eaf4, soft lilac #e9dff4, ivory #f7f7f2. Single isolated object, no text, no letters, no numbers, no logos, no people, no ground shadow. Square 1024x1024.

Verify the alpha channel before using an asset:

```bash
python -c "from PIL import Image; im=Image.open('t-key.png'); print(im.mode, im.getextrema()[-1])"   # want: RGBA (0, 255)
```

## Story photos (backgrounds)

> Photographic style: candid documentary lifestyle photo, looks like a real moment captured on a 35mm camera, natural available light, slight film grain, shallow depth of field, real skin texture, NOT a posed stock photo, nobody looking at the camera. Muted warm palette with hints of sage green and butter yellow. No text, no readable words, no logos. Portrait 1024x1536.
> Scene: **[the exact moment from the hook]**. Leave a calm area of **[top/bottom]** for text.

Crop to 4:5 and compress with Pillow:

```bash
python -c "from PIL import Image; Image.open('p.png').convert('RGB').crop((0,200,1024,1480)).resize((1080,1350)).save('p.webp','WEBP',quality=84)"
```

AI-generated people can look fake up close. Tell the user, and swap in a real customer or agent photo when one is available.

## Assets already made (`assets/`)

| File | Use |
|---|---|
| key.webp | Clay house key on a keyring |
| calendar.webp | Clay calendar with a chat bubble |
| hourglass.webp | Clay hourglass with chat bubbles |
| moon.webp | Clay moon with a chat bubble |
| dinner.webp | Agent at dinner with her kids, phone glowing on the table |
| orig-*.webp | The original pre-redesign posts, for before/after comparisons |

All clay objects have transparent backgrounds.
