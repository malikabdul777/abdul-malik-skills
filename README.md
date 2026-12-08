# Abdul Malik Skills

My collection of agent skills for Claude Code (and other agents that support `SKILL.md` skills).

## Install a skill

```bash
npx skills add https://github.com/malikabdul777/abdul-malik-skills --skill <skill-name>
```

Works for anyone, no GitHub login needed. Requires Node.js (for `npx`).

## Skills

| Skill | What it's for | Install |
|---|---|---|
| `followuphub-ai-post-generator` | Creating FollowUpHub LinkedIn/social image posts: marketing rules, design language, Codex CLI image generation, PNG export | `npx skills add https://github.com/malikabdul777/abdul-malik-skills --skill followuphub-ai-post-generator` |

## Adding a new skill

1. Create `skills/<skill-name>/SKILL.md` with `name` and `description` frontmatter.
2. Add a row to the table above.
3. Commit and push.
