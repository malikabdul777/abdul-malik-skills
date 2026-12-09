# Series log

The log is what keeps a series varied across weeks. Without it, each post is only compared with the one before it, and a handful of layouts start cycling.

## Where it lives

Keep `series-log.jsonl` in the folder where the series' posts are exported, one JSON object per line, newest last. Create it with the first post. If the user keeps posts somewhere else, ask once where the log should go.

## One line per post

```json
{"date":"2026-12-08","slug":"after-hours-lead","format":"photo-full-bleed","composition":"text-top, proof-bottom-right","colour_field":"photo","headline":"serif-italic-twist","proof":"notification-card","people":["Maya"],"scene_type":"conversation","claim":"clm_…","image":{"role":"background","subject":"agent off duty, reading","setting":"living room","shot":"medium wide","light":"night lamp","people":"woman, 40s"},"prop_style":null}
```

Field values are free text, but reuse the same words for the same thing so repeats are easy to spot. Use the format names from the Formats table in `SKILL.md`.

## Before designing a post

Read the last 10 lines and check:

- **Format:** not used in the last 3 posts.
- **Claim:** the post's main claim ID not used in the last 7 posts.
- **Scene type:** not used in the last 2 posts (see "Scene type first" in `SKILL.md`).
- **Proof device:** not used in the last 2 posts. Use the names from the Proof device list in `SKILL.md` (e.g. `phone-chat`, `inbox-list`), so a repeat is easy to spot.
- **Free choices:** at least 3 of format, composition, colour field, headline treatment and proof device differ from the previous post.
- **Names:** no first name in `people` (everyone named in the UI) used in the last 10 posts.
- **Image:** no subject, setting, shot type or light used in the last 5 posts; vary the people across the last 10 (age, gender, ethnicity, or no person at all).
- **Prop style:** not the same as the previous post that used a prop.
- **Combination:** the format + colour field + proof device combination is not in the last 10 lines.

If a rule forces a format that suits the idea badly, pick the next-best format and change the other free choices more. Never break the cold-reader test to make a post different.
