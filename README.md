# Pushkar Raghuwanshi · Portfolio

Single-page portfolio built with Next.js 15 (App Router). No database, no environment variables, nothing to configure.

## Deploy to Vercel (about 5 minutes)

**Option A: GitHub + Vercel (recommended, auto-deploys on every push)**
1. Create a new empty repository on GitHub, e.g. `portfolio`.
2. Unzip this folder and push it:
   ```bash
   cd pushkar-portfolio
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/PushkarRaghuwanshi/portfolio.git
   git push -u origin main
   ```
3. Go to https://vercel.com/new, sign in with GitHub, pick the repository and click **Deploy**.
   Vercel detects Next.js automatically; leave every setting at its default.
4. You get a URL like `portfolio-xxxx.vercel.app`. Rename it under Project → Settings → Domains.

**Option B: Vercel CLI (no GitHub needed)**
```bash
npm i -g vercel
cd pushkar-portfolio
vercel        # answer the prompts, then
vercel --prod
```

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Editing content
All text lives in `components/data.js`, taken only from the resume.
- **Sections hide themselves when empty.** `achievements` and `codingProfiles` are empty, so those sections and their nav links don't appear. Fill the arrays to show them.
- **Photo:** put e.g. `photo.jpg` in `public/` and set `photo: "/photo.jpg"` in `profile`. Until then the hero shows initials.
- **Resume:** replace `public/Pushkar_Raghuwanshi_Resume.pdf`. The in-page preview is an image of the PDF (`public/resume-preview.webp`) so it shows on every phone; regenerate it with
  `pdftoppm -r 160 -png -singlefile public/Pushkar_Raghuwanshi_Resume.pdf public/resume-preview` and convert to WebP (or point `resumePreview` at the PNG).
- **Contact form** opens the visitor's email app with the message filled in, so it needs no backend.
