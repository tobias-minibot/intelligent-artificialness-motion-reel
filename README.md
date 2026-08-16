# Intelligent Artificialness

Placeholder landing page built around the recovered motion reel.

## Files

- `index.html` - static landing page.
- `animations.jsx` - recovered React scene source, using the slower final timing.
- `vercel.json` - static Vercel settings.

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
- The page needs internet access for React/Babel/font CDN dependencies.
