# Maztech — Static Site

A pure HTML/CSS/JS version of the Maztech site, deployable to Vercel as a static site.

## Files
- `index.html` — homepage
- `contact.html` — contact page (linked as `/contact` thanks to `cleanUrls`)
- `styles.css` — site styles
- `assets/` — images & logo
- `vercel.json` — Vercel config (clean URLs)

## Deploy to Vercel

### Option A — CLI
```bash
cd static
npx vercel deploy --prod
```
Accept the defaults — no framework, no build step, output directory `.`.

### Option B — Dashboard / GitHub
1. Push this folder (or the whole repo) to GitHub.
2. In Vercel, "Add New Project" → import the repo.
3. Set **Root Directory** to `static`.
4. Framework Preset: **Other**. Build Command: *(leave blank)*. Output Directory: *(leave blank)*.
5. Deploy.

That's it — `index.html` is served at `/`.
