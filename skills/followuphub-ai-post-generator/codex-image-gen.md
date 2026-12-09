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

## Supporting objects (transparent)

Ask for transparency explicitly. Never cut a background out afterwards: flood-fill cutouts leave white halos or eat pale parts of the object.

Every object prompt has a fixed part and a varied part. Keep the fixed part word for word, so the series stays consistent, and pick the varied part fresh each time, checking the series log.

**Fixed part:**

> Use your built-in image generation tool to create ONE image with a fully TRANSPARENT background (alpha channel, use the transparent background option)… Palette strictly: sage #d6edc7, deep forest #29472c, butter #f7e69b, pale blue #e0eaf4, soft lilac #e9dff4, ivory #f7f7f2. No text, no letters, no numbers, no logos, no people, no ground shadow. Square 1024x1024.

**Varied part** (pick one from each row; don't repeat the previous prop post's style or angle):

| Choice | Options |
|---|---|
| Prop style | Soft 3D clay (matte, rounded, chunky) · Paper cut-out (layered card, visible paper edges, soft shadows between layers) · Real object (photographic product shot of a real item, e.g. a house key, a sticky note, a phone) · Glossy toy-like 3D (smooth plastic, subtle reflections) |
| Arrangement | One object · A pair that tells a before/after · A small cluster of 3 related objects · One object leaning or tipping, as if resting on a ledge in the layout |
| Camera angle | Three-quarter view · Straight-on · Top-down · Low hero angle looking up |
| Object | Whatever stands for this post's idea. Brainstorm three and pick the least obvious one that still reads in one glance |

Example: "Image: a paper cut-out of a front door slightly ajar with a speech bubble slipping through, layered card with visible paper edges, three-quarter view, single object. [fixed part]"

Verify the alpha channel before using an asset:

```bash
python -c "from PIL import Image; im=Image.open('t-key.png'); print(im.mode, im.getextrema()[-1])"   # want: RGBA (0, 255)
```

## Story photos (backgrounds)

As with objects, keep the fixed style and vary the scene.

**Fixed part:**

> Photographic style: candid documentary lifestyle photo, looks like a real moment captured on a 35mm camera, slight film grain, real skin texture, NOT a posed stock photo, nobody looking at the camera. Subtle hints of sage green and butter yellow in the scene. No text, no readable words, no logos. Portrait 1024x1536.
> Scene: **[the exact moment from the hook]**. Leave a calm area of **[top/bottom/left/right]** for text.

**Varied part** (pick one from each row, avoiding anything used in the last 5 posts in the series log):

| Choice | Options |
|---|---|
| Shot | Wide environmental · Medium · Over the shoulder · Close-up of hands and phone · Top-down on a table · Through a doorway or window |
| Light | Morning daylight · Overcast and soft · Midday bright · Golden hour · Blue hour · Night under a lamp · Car interior at night |
| Setting | Kitchen · Living room · Car (parked) · Open house · Staged living room · Office desk · Café · Sidewalk outside a listing · Moving boxes in a new home · Backyard |
| Depth | Shallow (subject sharp, background soft) · Deep (the whole room readable) |
| People | Vary age, gender and ethnicity across the series, and sometimes show no face at all: just hands, a phone, a car seat. People appear only when they are the story |

Add the choice to the prompt in plain words, e.g. "Over-the-shoulder shot, overcast soft light, parked car, shallow depth of field."

Crop to 4:5 and compress with Pillow:

```bash
python -c "from PIL import Image; Image.open('p.png').convert('RGB').crop((0,200,1024,1480)).resize((1080,1350)).save('p.webp','WEBP',quality=84)"
```

AI-generated people can look fake up close. Tell the user, and swap in a real customer or agent photo when one is available.

## Faces in the UI (profile photos)

Small faces inside the product UI: a chat header, message bubbles, inbox rows, a call card, a team row. They make a post human without a big person beside the message. Use them only where the real app would show a photo.

**Make each face belong to the post.** Decide who the person is from the story before writing the prompt: the young couple who asked "Can we see it this weekend?", the older seller with a garden, the agents on a team. If the post already shows part of that person (hands in a photo), the face must match: skin tone, jewellery, clothes.

**Make it look like a real profile photo, not a model.** People set casual photos: a selfie in the car, a porch, a park with the dog, a family dinner, squinting in the sun. Ask for that, in the person's own setting and light. Unlike the story photos, a profile photo may look at the camera: that is how selfies are taken. Avoid studio light, plain backdrops and perfect symmetry; those read as stock.

**Generate several at once.** One image as a 2×2 grid of four separate photos, each of a different person in a different place, divided by thin white gutters, gives four faces from one Codex call. Describe each tile's person and place in the prompt. Ask for head and shoulders, the face roughly centred so it can be cropped to a circle, no text or logos.

**Blend it in.** Crop each tile to the face, resize to about 256 px, and pull it slightly toward the post's palette (a little less saturation, a faint ivory/butter cast), so it sits in the design rather than on it:

```bash
python -c "
from PIL import Image, ImageEnhance
im=Image.open('grid.png').convert('RGB'); W,H=im.size
tile=im.crop((6,6,W//2-6,H//2-6))                  # top-left tile
w,h=tile.size; s=int(min(w,h)*.72); x=int(w*.5-s/2); y=int(h*.42-s/2)
face=tile.crop((x,y,x+s,y+s)).resize((256,256),Image.LANCZOS)
face=Image.blend(ImageEnhance.Color(face).enhance(.9),Image.new('RGB',(256,256),(247,236,205)),.06)
face.save('pp-name.webp','WEBP',quality=88)"
```

In the HTML, show it at the app's own avatar size with `border-radius:50%` and the UI's ring or dot, and mark it `data-ui` so the layout check treats it as part of the interface (see `design-language.md`). Check each crop at full size before use: cut-off chins, two faces in one circle (unless it's a couple on purpose) or a half-visible second person mean a new crop.

## Assets already made (`assets/`)

| File | Use |
|---|---|
| key.webp | Clay house key on a keyring |
| calendar.webp | Clay calendar with a chat bubble |
| hourglass.webp | Clay hourglass with chat bubbles |
| moon.webp | Clay moon with a chat bubble |
| dinner.webp | Agent at dinner with her kids, phone glowing on the table |
| orig-*.webp | The original pre-redesign posts, for before/after comparisons |

All clay objects have transparent backgrounds. They show the finish to aim for; generate new objects for new posts rather than reusing these, unless the idea calls for exactly one of them.
