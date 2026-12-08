---
name: followuphub-ai-post-generator
description: Use when creating, redesigning, writing copy for, or reviewing FollowUpHub (followuphub.ai) LinkedIn or social media image posts, ad creatives or marketing graphics, or when generating photos and 3D assets for them with Codex CLI.
---

# FollowUpHub AI Post Generator

## Overview

A FollowUpHub post has one job: a real estate agent who has never heard of us stops scrolling and understands what we sell in one look. Think like a senior marketer and copywriter, not a template filler.

**Every line has exactly one job.** If a line has no job, cut it. If a job has no line, the post is broken. Never fix "too much text" by deleting the context, and never fix "missing context" by adding sentences.

**What we sell:** FollowUpHub.ai is an AI-powered real estate CRM that calls, texts, emails and nurtures leads, and books appointments. Audience: real estate agents and teams. Tagline: "You show the homes. We keep leads moving."
**Offer facts (verify before use):** 14-day trial, no card needed · CAD 49.99/month basic · month-to-month · annual plan = 2 months free · 250+ lead-source integrations. Stats used in older posts: about 80% of follow-ups automated, 10+ hours a week saved. Confirm both with the user before publishing.

## Why so few words (research)

- People look at a piece of content in the mobile feed for **about 1.7 seconds** (a 2016 test commissioned by Facebook, run by Fors Marsh).
- Adults read about **238 words per minute, roughly 4 words a second** (Brysbaert, 2019).
- 1.7 s × 4 words/s means **about 7 words before they scroll past**. Billboards with 7 words or fewer got about 50% more brand recall (Blasko 1985).

## Post structure (every post, top to bottom)

| # | Slot | Job | Rule | Example |
|---|---|---|---|---|
| 1 | Who pill | Who it's for | Small ivory pill, mono caps | `FOR REAL ESTATE AGENTS` |
| 2 | Problem | Stop the scroll | **The biggest text, 7 words or fewer** | "10+ hrs a week lost chasing leads." |
| 3 | What FollowUpHub does | Explain the solution | One bold line, or a product UI showing it happen. Must name FollowUpHub. | "Let FollowUpHub's AI do the chasing." |
| 4 | CTA ribbon | Get the click | Butter strip at the very bottom with the logo mark (see CTA ribbon) | "Take your 10 hours back, free for 14 days · Link in comments ↓" |

- **Word budget:** slots 1–3 together use **about 20 words or fewer**. The ribbon doesn't count toward the limit.
- **Text blocks:** at most the pill, one message block, one solution line and the ribbon. Anything else is shown visually or goes in the caption.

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

Every image must make sense in the post and blend into it. Each image does one of two jobs:

| Role | What it is | How to blend it in |
|---|---|---|
| **Background** | A full-bleed photo of the story's moment (e.g. an agent at dinner, phone glowing) | Text on calm areas only, with a gradient behind it. Never on faces. Put product UI next to what it refers to. |
| **Supporting asset** | A 3D clay object that stands for the idea (hourglass = time, calendar = timing) | Transparent PNG with a soft shadow. Never covers text or the logo. Use it as the bridge between sections when possible. |

**Image test:** cover the image. Does the post lose meaning? If not, the image is decoration: replace it or remove it. People appear only when they are the story.

## Formats (rotate, never repeat back-to-back)

| Format | Use when | Build |
|---|---|---|
| Photo | The story is a human moment | Background photo + one UI card tying it to the product |
| Product | The point is something the AI does | Phone mockup showing the conversation and the outcome chip, plus a clay object |
| Big type | The point is a number | Giant number + what it costs, then a dark band with the solution |

More ideas: before/after split, customer quote, pipeline diagram.

## Workflow

1. Pick one moment agents have lived through.
2. Fill the four slots and run the cold-reader test.
3. Check continuity: repeated key words and a visual bridge.
4. Pick a format different from the neighbouring posts. Choose images that pass the image test, and generate them with Codex (`codex-image-gen.md`).
5. Build the post on a 1080×1350 HTML canvas, starting from `reference-posts.html` (see `design-language.md`).
6. Screenshot it and check every red flag. Fix, then export to PNG.
7. Deliver three things: the PNG, the caption, and the first comment.

**Caption:** the hook goes in the first line, about 200 characters before "see more". Then short paragraphs: the story, what FollowUpHub does, "Link in the first comment.", and an easy closing question.
**First comment:** the offer and link, e.g. "Try it free for 14 days, no card needed: followuphub.ai".

## Red flags: stop and fix

- The problem line is longer than 7 words, or the post uses more than about 20 words before the ribbon
- The post is missing who it's for, what FollowUpHub does, or the CTA (the cold-reader test fails)
- A cryptic minimal line, e.g. "10+ hours a week, back." Back from what? For whom?
- The sections read as separate boxes: no repeated key words, no visual bridge
- A generic CTA copied across posts, a drawn button, or "click here"
- A stock person with no role in the story; an image that fails the image test
- An object or bubble touching text, a face covered, or the ribbon covering the UI payoff
- Every post in the series uses the same layout
- Animation in the preview (posts are static PNGs)
- A white halo around a 3D object; invented stats stated as fact
