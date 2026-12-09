# Portfolio — Ben (BenCraft-IO)

Professional portfolio and personal digital identity website for Ben (BenCraft-IO): BSc Botany student in Bangladesh, learning Python, web development, AI, automation and cybersecurity.

**Live site (GitHub Pages):** https://bencraft-io.github.io/portfolio/

## What is in this repository

A complete static website — vanilla HTML, CSS and JavaScript only. No build step, no backend, no tracking.

- `index.html` — homepage profile
- `photography/`, `coding/`, `writing/`, `education/`, `it-support/` — category pages
- `writing/article-template.html` — clean article template
- `cv.html` — print-friendly CV view (Print / Save as PDF)
- `404.html` — custom not-found page
- `assets/css/style.css` — black theme by default (dark/light toggle), cyan accent used sparingly
- `assets/js/data.js` — **central profile data: edit this file to update the site**
- `assets/js/main.js` — theme, INFO toggle, nav, copy-email, contact form (FormSubmit), background music + spectrum, share, lightbox
- `assets/img/` — profile photograph (`avatar.jpg`, round with a soft glowing ring), placeholder gallery images, real QR code (`qr.png`)
- `assets/audio/theme.mp3` — background music (genuine MP3, ~3 min loop; see "Background music" below)
- `documents/` — generated PDFs: `ben-portfolio.pdf`, `ben-cv.pdf`
- `ben.vcf` — downloadable contact card (name, email, GitHub, website)
- `favicon.svg`, `favicon.ico` — monogram B

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Update your information

1. Edit `assets/js/data.js` — name, bio, email, social links, skills, projects.
2. To change the profile photo, replace `assets/img/avatar.jpg` (keep the same filename). To add photographs, see "How to add a photo" below.
3. Regenerate the PDFs and QR code if the site URL or contact details change (see `TEST-REPORT.md` in the staging folder for how they were made).
4. Commit and push; GitHub Pages republishes automatically.

## How to add a photo

The photography gallery is driven by the `photos` array in `assets/js/data.js` — one line per photo, no other code change needed. Categories: Moonlight, River, Bird in Flight, Tree Symmetry, Streets of Geometry, Leaf Study. Real photos live in `assets/img/gallery/<category>/`, e.g. `assets/img/gallery/moonlight/moon-over-river.jpg`.

**Easiest way:** send the photo to Ruhi in chat and say which category it belongs to — Ruhi adds it and publishes it for you.

**Do it yourself:**
1. Upload the photo file to the right category folder in the `BenCraft-IO/portfolio` repo on GitHub (e.g. `assets/img/gallery/river/`).
2. Add one line to the `photos` array in `assets/js/data.js`:
   `{file:"../assets/img/gallery/river/my-photo.jpg", category:"river", caption:"My caption", tag:"River", alt:"Description of the photo"}`
3. Commit and push; GitHub Pages republishes automatically.

## How to add an article

The writing page is driven by the `articles` array in `assets/js/data.js` — one line per article, no other code change needed. Categories: Botany, Tech, Learning. Each article is its own page in `writing/`, made by copying `writing/article-template.html`.

**Easiest way:** send the article text to Ruhi in chat and say which category it belongs to — Ruhi adds it and publishes it for you.

**Do it yourself:**
1. Copy `writing/article-template.html` to `writing/<slug>.html` (e.g. `writing/why-i-started-learning-python.html`) and fill in the title, date, introduction, sections and sources. The template file itself stays as the template — do not edit it in place.
2. Add one line to the `articles` array in `assets/js/data.js`:
   `{slug:"why-i-started-learning-python", title:"Why I started learning Python", category:"learning", date:null, excerpt:"One or two sentences about the article.", file:"why-i-started-learning-python.html", sample:false}`
   (`date` stays `null` until the article is actually published — then replace it with the real publication date, e.g. `"2026-12-20"`. Never invent a date. `sample:false` for a real article; the two sample entries in the array link to the template until real articles replace them.)
3. Commit and push; GitHub Pages republishes automatically.

## Contact form — activation required (read first)

The contact form posts to **FormSubmit** (`https://formsubmit.co/benjiralahi.dev@gmail.com`), a free form-to-email service — a static site cannot send email by itself, and there is no custom backend. Hidden fields set the subject to "New message (From Your Portfolio)", the table template, a honeypot field, and a return to `index.html?sent=1` (which shows a thank-you message). Spam protection (captcha) is on.

**Activation:** FormSubmit sends an **activation email to benjiralahi.dev@gmail.com on the first submission. Ben MUST click the activation link in that email before any message is delivered.** Until he activates, messages will not arrive. To test: submit the form once, click the activation link, then submit again.

## Background music

- The theme music is `assets/audio/theme.mp3` (about 3 minutes, loops). It was copied from Ben's other portfolio and converted to a genuine MP3 (the file was an M4A container mislabelled `.mp3`).
- Music **never autoplays** — browsers block autoplay with sound. On a first visit the homepage asks "Background music?" with **Play music** / **No thanks**. A small floating speaker button sits right beside the profile photo on the homepage (and bottom-right on other pages) and mutes/unmutes at any time. A tiny chevron next to the homepage speaker opens a dropdown menu: **Play music**, **Mute**, **Music off**. The choice is remembered in `localStorage`.
- A cyan spectrum visualizer **rings the profile photo** on the homepage — frequency bars radiate outward from the glowing avatar, driven by a Web Audio analyser. **When the music is muted, the spectrum auto-hides.** It is also hidden when music is off or never started, and under `prefers-reduced-motion`.
- Limitation: music restarts when navigating between pages (static multi-page site, no persistent player). The speaker button state is remembered, so a muted choice stays muted.

## Placeholders still to fill in

 - Photography gallery images (profile photograph is now set)
- WhatsApp public link (no phone number provided yet — the handle @An0n9im0us is shown unlinked)
- Real articles (two sample entries are marked as samples)
- NanoGain one-sentence definition

## License

MIT — see `LICENSE`.
