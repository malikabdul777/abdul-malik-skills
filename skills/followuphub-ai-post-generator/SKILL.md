---
name: followuphub-ai-post-generator
description: Use when creating, redesigning, writing copy for, or reviewing FollowUpHub (followuphub.ai) LinkedIn or social media image posts, ad creatives or marketing graphics, or when generating photos and 3D assets for them with Codex CLI.
---

# FollowUpHub AI Post Generator

## Overview

A FollowUpHub post has one job: a real estate agent who has never heard of us stops scrolling and understands what we sell in one look. **Clarity beats cleverness. Every element must earn its place.**

Think like a senior marketer and copywriter, not a template filler.

**What we sell:** FollowUpHub.ai is an AI-powered real estate CRM that calls, texts, emails and nurtures leads, and books appointments. Audience: real estate agents and teams. Tagline: "You show the homes. We keep leads moving."
**Offer facts (verify before use):** 14-day trial, no card needed · CAD 49.99/month basic · month-to-month · annual plan = 2 months free · 250+ lead-source integrations · webhooks, Zapier, REST API. Stats used in older posts: about 80% of follow-ups automated, 10+ hours a week saved. Confirm both with the user before publishing.

## Workflow

1. **One idea per post.** Choose a moment agents have lived through (a lead texting during dinner, "not until spring", hours spent chasing texts).
2. **Write the image copy** using the formula below, then run the **cold-reader test**.
3. **Pick a format** different from the neighbouring posts (see Formats).
4. **Choose images** that pass the **image test** (see Images). Generate them with Codex: see `codex-image-gen.md`.
5. **Build the post** as a 1080×1350 HTML canvas in the brand design language: see `design-language.md`. Start from `reference-posts.html`.
6. **Screenshot it and check every red flag.** Fix, then export to PNG (`design-language.md` → Export).
7. **Deliver three things per post:** the PNG, the caption, and the first comment.

## Copy formula (on the image)

| Slot | Job | Example |
|---|---|---|
| 1. Hook | A moment or pain agents recognize. Serif, the biggest text. | "9:47 pm. A new lead texts." |
| 2. Twist | The turn, in italics with an accent color. | "She didn't reply. Her AI did." |
| 3. What FollowUpHub does | One plain sentence, or a product UI that shows it happening. | "FollowUpHub's AI asks your leads when, then follows up right on time." |
| 4. Who | Sign-off, **required on every post**. | "FollowUpHub · AI follow-up CRM for real estate agents" |

**Cold-reader test (must pass):** show only the image to someone who has never heard of FollowUpHub. They must be able to answer:
1. What problem is this about?
2. What does the product do about it?
3. Who is it from?

If any answer is "no idea", the post fails. Add the missing slot even if it costs words. Keep it as short as possible while still passing, usually 10–30 words. The caption does the explaining.

## Images

Every image must make sense in the post and blend into it. An image does exactly one of two jobs:

| Role | What it is | How to blend it in |
|---|---|---|
| **Background** | A full-bleed photo of the story's moment (e.g. an agent at dinner with the phone glowing) | Place text on calm areas only. Add a gradient behind text so it stays readable. Put any product UI next to the object it refers to (a card beside the phone). Never cover faces. |
| **Supporting asset** | A 3D clay object that stands for the idea (calendar = timing, hourglass = time, key = new home) | Transparent PNG with a soft drop shadow, in brand colors. Never overlaps text or the logo. Balances the layout. |

**Image test:** cover the image. Does the post lose meaning? If not, the image is decoration: replace it or remove it. People appear **only when they are the story**. Never use a posing stock portrait next to cards.

## Formats (rotate, never repeat back-to-back)

| Format | Use when | Build |
|---|---|---|
| Photo | The story is a human moment | Background photo + one UI card linking it to the product |
| Product | The point is something the AI does | Phone mockup showing the real conversation and outcome chip, plus a clay object |
| Big type | The point is a number | Giant serif number + what it means + a dark band stating the solution |
| More ideas | Variety | Before/after split, customer quote, pipeline diagram |

## Caption and first comment

- **Caption:** the hook goes in the first line (about 200 characters show before "see more"). Then short paragraphs: the story, what FollowUpHub does, "Link in the first comment.", and an easy closing question that invites comments.
- **First comment:** the offer and link, e.g. "Try it free for 14 days, no card needed: followuphub.ai".
- No URL in the post body. LinkedIn tends to show posts with outbound links to fewer people.

## Red flags: stop and fix

- A CTA button, "click here" or a link styled as a button **inside the image** (images can't be clicked)
- The image doesn't name FollowUpHub and its category
- Cryptic copy that fails the cold-reader test (e.g. "10+ hours a week, back." Back from what? How?)
- A wall of text, feature-card lists, or four cards with equal weight
- A stock person with no role in the story; an image that fails the image test
- Every post in the series uses the same layout
- Generic "AI template" look: dark green, mono eyebrows on everything, grid background, decorative circles
- Animation or hover effects in the preview (posts are static PNGs; motion means a separate MP4 video post)
- White halo or box around a 3D object (regenerate it with a transparent background)
- Invented stats stated as fact; example chats not flagged as examples when delivering
