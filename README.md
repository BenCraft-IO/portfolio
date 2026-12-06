# Portfolio — Ben (Prog-Ben)

Professional portfolio and personal digital identity website for Ben (Prog-Ben): BSc Botany student in Bangladesh, learning Python, web development, AI, automation and cybersecurity.

**Live site (GitHub Pages):** https://prog-ben.github.io/portfolio/

## What is in this repository

A complete static website — vanilla HTML, CSS and JavaScript only. No build step, no backend, no tracking.

- `index.html` — homepage profile
- `photography/`, `coding/`, `writing/`, `education/`, `it-support/` — category pages
- `writing/article-template.html` — clean article template
- `cv.html` — print-friendly CV view (Print / Save as PDF)
- `404.html` — custom not-found page
- `assets/css/style.css` — monochrome design system (dark/light)
- `assets/js/data.js` — **central profile data: edit this file to update the site**
- `assets/js/main.js` — theme, INFO toggle, nav, copy-email, contact form, share, lightbox
- `assets/img/` — profile photograph (`avatar.jpg`, round with a soft glowing ring), placeholder gallery images, real QR code (`qr.png`)
- `documents/` — generated PDFs: `ben-portfolio.pdf`, `ben-cv.pdf`
- `ben.vcf` — downloadable contact card (name, GitHub, website only)
- `favicon.svg`, `favicon.ico` — monogram B

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Update your information

1. Edit `assets/js/data.js` — name, bio, email, social links, skills, projects.
2. To change the profile photo, replace `assets/img/avatar.jpg` (keep the same filename); replace the `assets/img/gallery-*.svg` files with your photographs.
3. Regenerate the PDFs and QR code if the site URL or contact details change (see `TEST-REPORT.md` in the staging folder for how they were made).
4. Commit and push; GitHub Pages republishes automatically.

## Placeholders still to fill in

- Email address (currently `your-email@example.com`)
- Social profile links other than GitHub (Instagram, Facebook, X, Pinterest, LinkedIn, TikTok, WhatsApp, Telegram — shown as "Coming soon" on the site)
- Photography gallery images (profile photograph is now set)
- Real articles (two sample entries are marked as samples)
- NanoGain one-sentence definition

## License

MIT — see `LICENSE`.
