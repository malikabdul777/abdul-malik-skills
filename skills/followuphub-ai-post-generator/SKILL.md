---
name: followuphub-ai-post-generator
description: Use when creating, redesigning, writing copy for, or reviewing FollowUpHub (followuphub.ai) LinkedIn or social media image or short video posts, ad creatives or marketing graphics, or when generating photos and 3D assets for them with Codex CLI.
---

# FollowUpHub AI Post Generator

## Overview

A FollowUpHub post has one job: a real estate agent who has never heard of us stops scrolling and understands what we sell in one look. Think like a senior marketer and copywriter, not a template filler.

**Every line has exactly one job.** If a line has no job, cut it. If a job has no line, the post is broken. Never fix "too much text" by deleting the context, and never fix "missing context" by adding sentences.

**What we sell:** FollowUpHub.ai is an AI-powered real estate CRM that calls, texts, emails and nurtures leads, and books appointments. Audience: real estate agents and teams. Tagline: "You show the homes. We keep leads moving."
**Facts come from the claim register, never from memory.** In the FollowUpHub repo, read `knowledge/followuphub/claims.jsonl` and use only claims whose `publicationStatus` is `approved`. Follow each claim's `limits` exactly (for example, a customer's testimonial result must read as one team's result, never as an average), and never use a `withdrawn` claim. If a fact you want is not there, leave it out or ask the user; do not add it. Outside that repo, ask the user for the current offer facts. As of 2026-12-08 the register's offer was: 14-day trial with no credit card · CAD 49.99/month Basic · month to month · yearly billing gives 2 months free. Prices change, so check the register first.

## Why so few words (research)

- People look at a piece of content in the mobile feed for **about 1.7 seconds** (a 2016 test commissioned by Facebook, run by Fors Marsh).
- Adults read about **238 words per minute, roughly 4 words a second** (Brysbaert, 2019).
- 1.7 s × 4 words/s means **about 7 words before they scroll past**. Billboards with 7 words or fewer got about 50% more brand recall (Blasko 1985).

## Start from one claim, not a scenario

Each post sells **one benefit, built on one approved claim** from the register: 10+ hours back, four channels in one place, a reply in under a minute, month to month with no contract, 250+ lead sources. Pick a claim the last **seven** posts did not build on, then the clearest way to show it: a big number, an object, a photo, a before/after, or a moment from an agent's day. A scenario (a lead texts at night, a call is missed) is one way to show a benefit, not the default; a series of missed-call stories reads as one post repeated.

## Post structure (every post, top to bottom)

| # | Slot | Job | Rule | Example |
|---|---|---|---|---|
| 1 | Who pill | Who it's for | Small ivory pill, mono caps | `FOR REAL ESTATE AGENTS` |
| 2 | Problem | Stop the scroll | **The biggest text, 7 words or fewer** | "10+ hrs a week lost chasing leads." |
| 3 | What FollowUpHub does | Explain the solution | One bold line, or a product UI showing it happen. Must name FollowUpHub. | "Let FollowUpHub's AI do the chasing." |
| 4 | CTA ribbon | Get the click | Butter strip at the very bottom with the logo mark (see CTA ribbon) | "Take your 10 hours back, free for 14 days · Link in comments ↓" |

- **Word budget:** slots 1–3 together use **about 20 words or fewer**. The ribbon doesn't count toward the limit.
- **Proof budget:** the text inside the proof device (messages, notification lines, card fields, steps, names and times) uses **about 30 words or fewer**. The proof shows the moment at a glance; it is not a transcript. One or two short messages beat a whole conversation.
- **Text blocks:** at most the pill, one message block, one solution line and the ribbon. Anything else is shown visually or goes in the caption.
- **Two blocks carry the post:** the headline and one hero. The headline is the problem line, often with the solution as its second, italic half in the same serif ("They're ready now. Not in five hours. *FollowUpHub replies in under a minute.*"). The hero is one thing: a big number, an object, a photo, or one small piece of product UI. Product UI appears only when the story needs it, and then it is the hero, not an extra. Headline + a separate solution paragraph + a UI card + an object is four blocks: too many.

**Cold-reader test (must pass):** show only the image to someone who has never heard of FollowUpHub. They must be able to answer:
1. Who is it for?
2. What problem is it about?
3. What does FollowUpHub do about it?
4. What should I do next?

If any answer is "no idea", the post fails.

## Continuity: one story, not stacked boxes

- **Repeat key words.** Each section reuses a word from the one before. The problem says "chasing leads", the solution says "do the chasing", and the ribbon says "take your 10 hours back".
- **Bridge with a visual.** At least one visual crosses the line between sections. For example, the hourglass base dips into the dark band, or a notification card sits next to the phone in the photo.
- **One reading line.** Align all text on one left edge, so the eye travels in a straight line: who → problem → solution → CTA.

## CTA ribbon

- It's **text, not a button**. Images can't be clicked, so never draw a button or "click here".
- It **pays off this post's problem**. Never reuse one generic CTA across posts:

| Post problem | CTA |
|---|---|
| A lead texts at 9:47 pm | Never miss a late-night lead, free for 14 days |
| "Not until spring" | Never lose a "not yet" lead, free for 14 days |
| 10+ hrs lost chasing leads | Take your 10 hours back, free for 14 days |

- It **says where the link is**: "Link in comments ↓" (the link goes in the first comment).

## Images

Every image must make sense in the post and blend into it. Each image does one of three jobs:

| Role | What it is | How to blend it in |
|---|---|---|
| **Background** | A full-bleed photo of the story's moment (e.g. an agent at dinner, phone glowing) | Text on calm areas only, with a gradient behind it. Never on faces. Put product UI next to what it refers to. |
| **Supporting asset** | An object that stands for the idea (hourglass = time, calendar = timing), in one of the prop styles in `codex-image-gen.md` (clay, paper cut-out, real object) | Transparent PNG with a soft shadow. Never covers text or the logo. Use it as the bridge between sections when possible. Don't use the same prop style twice in a row. |
| **Face in the UI** | A small profile photo where the real app would show one: a chat header, a message bubble, an inbox row, an incoming-call card, an "assigned to" chip, a team row in a report | Sized and finished like the app's own avatar (round, its ring or online dot). It belongs to that post's person: the lead who texted, the seller asking, the agents on the team. See "Faces in the UI" in `codex-image-gen.md`. |

**Image test:** cover the image. Does the post lose meaning? If not, the image is decoration: replace it or remove it. People appear only when they are the story.

**Faces bring the human touch, inside the product.** Text-only and object-only posts feel cold, but a big stock person beside the message has nothing to do with it. Instead, put small faces where a real app would show them. A face goes only where the interface itself would carry a photo; a headline, a timeline line or an empty corner never gets one. If a post has no such spot, it has no face. Never use a cut-out person standing in the layout.

## Fixed and free: alike as a series, different every post

The series should look like one brand, but no two posts should look like copies. Split every decision into two kinds:

| Fixed (never change) | Free (must change from post to post) |
|---|---|
| Fonts, colour tokens, who pill, CTA ribbon with logo mark | **Format** (table below) |
| One left reading line, the word budget, the cold-reader test | **Composition**: where the text block sits (top, bottom, left column, over a band) and where the proof sits |
| Contextual CTA, "Link in comments ↓" | **Colour field**: which background (see `design-language.md`) |
| Image style rules (candid photos, no text in images) | **Image**: subject, setting, shot type, light, and the people in it (`codex-image-gen.md`) |
| | **Headline treatment**: plain serif with italic twist, giant number, quote marks, two-line contrast |
| | **Proof device**: phone chat, notification card, notification stack, inbox list, CRM card, calendar chip, call log, email preview, report card, timeline, before/after, or none |

**Variation rule:** each post differs from the one before it in at least **three** free choices, never repeats a format used in the last **three** posts, and never repeats a proof device used in the last **two** posts (a phone chat counts as one device whatever the format around it). Check this against the series log (`series-log.md`) before you design.

**Scene type first.** The words decide the picture: if the proof's words are chat messages, every proof device becomes a chat in a different frame. So before writing the post's words, pick its scene type, and never one used in the last **two** posts:

| Scene type | The proof's words | Proof devices that show it |
|---|---|---|
| Conversation | 1–3 short messages between a contact and FollowUpHub | phone chat, notification card or stack, inbox list, call log, email preview |
| Big number | One approved number and what it measures | none (big type), report card |
| Before / after | The same step by hand and with FollowUpHub | before/after |
| Timeline | 3–4 short timestamped steps, the outcome last | timeline, calendar chip, notification stack |
| CRM record | One contact's fields: stage, source, last activity, next step | CRM card |
| Report card | A few labelled facts or statuses | report card |
| Photo moment | None: a candid photo carries the post | none |
| Object metaphor | None, or one short label | none |

Then write words that fit it, and build the proof the type names: only a conversation shows chat messages.

**People's names:** a contact's first name in the UI (the lead who texted, the agent it was handed to) is not reused from the last **ten** posts. A recurring "Dana" reads as a template, not a story.

## Formats

Recipes, not templates. Build each one fresh from the shared pieces in `design-language.md`.

| Format | Use when | Recipe |
|---|---|---|
| Photo, full-bleed | The story is a human moment | Story photo fills the canvas; text on the calm area with a gradient; one proof card next to what it refers to |
| Photo, split | The moment and the result are two halves | Photo on one half (top or side), a solid colour field with the text and proof on the other; the proof overlaps the seam |
| Photo, inset | The setting matters less than the person's reaction | Solid colour field; the photo sits as a rounded card at a slight angle; text above or beside it |
| Product, phone | The point is something the AI says or does | Phone mockup with the conversation and the outcome chip; an object or second card as the bridge |
| Product, notification stack | Many small things happen without the agent | 3–4 stacked notification cards with times, slightly fanned; the last one is the outcome |
| Big type | The point is a number | Giant number + what it costs, then a band with the solution; an object crosses into the band |
| Before / after | Manual vs automated, or old vs new habit | Two halves in contrasting fields, same structure on both sides, the solution named on the "after" side |
| Customer quote | A real, permitted customer quote exists | Large quote in serif, name and role, small portrait only if permitted; never invent a quote |
| Timeline | The point is timing or a sequence | A horizontal or vertical line of 3–4 short timestamped steps, the AI's steps marked, the outcome at the end. Every dot sits centred on the line: set the line and the dots from one shared x (a `--rail` variable, as in the reference timeline), never from separate offsets; the layout check fails a dot more than 2 px off |
| Still life | The idea is best said with an object | One large object or prop photo carries the idea; the headline sits in its empty space |

## Series log

Keep one log per series so variety survives across weeks, not only between neighbours. See `series-log.md` for the format. Read it before you pick a format, and add a line after you export.

## Workflow

1. Read the last 10 entries of the series log (`series-log.md`). If there is no log, start one.
2. Pick one approved claim the last seven posts did not build on, the benefit it gives an agent, and its scene type (not one used in the last two posts).
3. Fill the four slots and run the cold-reader test.
4. Check continuity: repeated key words and a visual bridge.
5. Pick the free choices: a format not used in the last three posts, a proof device not used in the last two, then composition, colour field, headline treatment and image direction, so at least three differ from the previous post and none repeat a recent combination. Give the people in the UI first names not used in the last ten posts.
6. Choose images that pass the image test, and generate them with Codex using the variation lists in `codex-image-gen.md`.
7. Build the post on a 1080×1350 HTML canvas from the shared pieces in `design-language.md`. The posts in `reference-posts.html` are examples of the finish, not templates to copy.
8. Screenshot it, run the layout check (`layout-check.js`, see `design-language.md`) and check every red flag. Fix, then export to PNG.
9. Add the post's line to the series log.
10. Deliver three things: the PNG, the caption, and the first comment.

**Video:** a post can also be a short film made from the same approved words. Read `video.md` first; it says when motion earns its place, how the story runs, and the sizes, motion and sound. `reference-video.json` is a finished film.

**Caption:** the hook goes in the first line, about 200 characters before "see more". Then short paragraphs: the story, what FollowUpHub does, "Link in the first comment.", and an easy closing question.
**First comment:** one line that follows on from this post, then the offer, then one link. 200 characters or fewer in total.

- **The first line is new every time.** It names this post's problem or feature in fresh words. Don't repeat the hook or the ribbon, and don't reuse a line from another post.
- **The offer is the same every time:** "Try FollowUpHub free for 14 days, no credit card required:".
- **Posts about a plan-only feature** name the plan and invite the reader to see how it works, instead of the trial offer. Don't imply the trial includes that feature unless an approved claim says so.
- **One full link, at the end:** `https://www.followuphub.ai/`, or a more relevant FollowUpHub page when one exists.
- No hashtags, no second link, and no fact or number that isn't an approved claim.

These show the pattern. Never reuse their first lines:

| Post | First comment |
|---|---|
| Contact limits | Keep your past leads instead of choosing who to delete. Try FollowUpHub free for 14 days, no credit card required: https://www.followuphub.ai/ |
| Voice AI (Advanced plan) | The second try shouldn't depend on a sticky note. See how voice AI follow-up works on our Advanced plan: https://www.followuphub.ai/ |

## Red flags: stop and fix

- More than two main blocks besides the pill and the ribbon (e.g. headline, solution paragraph, UI card and object), or a UI added where a number, object or photo would say it faster
- The post builds on the same claim as one of the last seven, or is another scenario post when the last ones were scenarios too

- The problem line is longer than 7 words, or the post uses more than about 20 words before the ribbon
- The proof device carries more than about 30 words (a full conversation, a long list of steps or fields)
- The post is missing who it's for, what FollowUpHub does, or the CTA (the cold-reader test fails)
- A cryptic minimal line, e.g. "10+ hours a week, back." Back from what? For whom?
- The sections read as separate boxes: no repeated key words, no visual bridge
- A generic CTA copied across posts, a drawn button, or "click here"
- A first comment that is only a link or only the offer, or whose first line would fit any other post
- A stock person with no role in the story; an image that fails the image test
- An object or bubble touching text, a face covered, or the ribbon covering the UI payoff
- A card, line or object less than 40 px above the CTA ribbon, or a post that fails the layout check
- A face where the real app would show none, or a cut-out person standing in the layout
- A face that looks like a studio headshot or stock model, that doesn't fit the person in the post (age, role, what they wrote), or that carries a real person's name or company
- The format matches any of the last three posts, the proof device matches either of the last two, or fewer than three free choices changed from the previous post
- A contact's first name that appeared in any of the last ten posts
- A scene type used in either of the last two posts, or a proof whose words don't fit its scene type (e.g. chat messages in a timeline)
- The image repeats a recent subject, setting, shot type or light (check the log)
- The layout is a copy of a reference post with only the words changed
- Animation in the preview (posts are static PNGs)
- A white halo around a 3D object; invented stats stated as fact
- A fact that is not an approved claim, a claim used beyond its `limits`, or a withdrawn claim
