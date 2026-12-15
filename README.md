# Intelligent Artificialness

Landing page for Intelligent Artificialness (applied-AI practice, DC and NYC), with a motion reel behind the hero.

## Files

- `index.html` - practice homepage (hero reel, background, Diagnose / Build / Enable, contact).
- `practice.html`, `diagnose.html`, `build.html`, `enable.html` - the three-step practice.
- `responsible.html`, `about.html`, `contact.html`, `404.html` - supporting pages.
- `site.css`, `site.js` - shared layout, menu, and header.
- `content-placeholders.html` - unpublished section markup (client work, testimonials, team, news, and the rest). Not deployed; see `.vercelignore`.
- `assets/reel.<hash>.js` - precompiled reel (React 18.3.1 production build bundled in).
- `reel-src/` - reel source and build instructions (not deployed; see `.vercelignore`). The original `animations.jsx` is in git history before the 2026-12-14 redesign.
- `vercel.json` - static Vercel settings, security and cache headers.
- `local-automation.html`, `privacy-policy.html` - public app pages for the private Local Automation utility.

## Deployment

Live at https://intelligentartificialness.com (apex redirects to `www`).

Hosted on Vercel as project `intelligent-artificialness-motion-reel`, which holds both
the apex and `www` domains. As of 2026-08-16 this repo is connected to that project, so
**pushes to `main` deploy to production automatically**. Before that date the site was
published by manual `vercel` CLI uploads and this repo was only a copy of what had been
uploaded — edits here did not reach the live site.

DNS is at Namecheap, not Vercel, so the apex `A` record and the `www` `CNAME` are
maintained by hand. `vercel domains inspect` reports a nameserver mismatch for this
reason; that is expected and not a fault.

## Notes

- Source session: `~/.claude/projects/-Users-minibot/f4186bcc-b0fc-4d44-aace-b3a34de919d1.jsonl`
- File-history source: `~/.claude/file-history/f4186bcc-b0fc-4d44-aace-b3a34de919d1/8edd711c0864723f@v2`
- Timeline: 58.5 internal seconds, which plays as roughly 75 real seconds because of the 0.78x calm-clock; each of the five scenes holds for about 15 real seconds.
- The page loads only Google Fonts from a third party; React is bundled, no Babel in the browser.
