# בנו · מסעדה וקייטרינג — Website

Mobile-first, RTL Hebrew website for **בנו מסעדה וקייטרינג** in Haifa.
Editorial Mediterranean aesthetic — warm cream paper, deep charcoal ink,
saffron + gold accents.

## Stack

Pure HTML, CSS, and vanilla JavaScript. No build step. No dependencies.
Just open `index.html` in a browser, or deploy the folder to any static host
(Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## Features

- **RTL Hebrew** with proper logical properties throughout
- **Mobile-first** responsive layout, tested down to 320 px
- **Accessibility** — skip link, focus-visible, ARIA, reduced-motion support, high-contrast mode, semantic HTML
- **SEO** — JSON-LD `Restaurant` schema, Open Graph + Twitter Card, sitemap, robots.txt, canonical
- **Animations** — IntersectionObserver reveals, parallax hero, animated counters, 3D card tilt, marquee, scroll progress bar, custom cursor blob (desktop)
- **Floating WhatsApp button** with pulse and a prefilled message
- **Social links** — Instagram, Facebook, TikTok, WhatsApp
- **Contact form** that gracefully forwards to WhatsApp when no backend is wired up

## Files

```
index.html       Main page (Hebrew, RTL, semantic, schema-marked)
styles.css       Mobile-first stylesheet with full RTL support
script.js        Vanilla JS for motion, drawer, counters, tilt, parallax, form
robots.txt       Search-engine directives
sitemap.xml      Sitemap for crawlers
```

## Things to update before launch

The following placeholder values appear throughout `index.html`. Search-and-replace once you have the real details:

- Phone:    `04-852-8000` and `+972-4-852-8000`
- WhatsApp: `972528528000`
- Address:  `רחוב נווה שאנן 145, חיפה`
- Email:    `hello@beno-haifa.co.il`
- Domain:   `beno-haifa.co.il`
- Socials:  `beno.haifa` (Instagram, Facebook, TikTok)
- Geo coords in JSON-LD (currently approximated to Haifa)

## Local preview

Either open `index.html` directly, or serve it locally for cleaner relative paths:

```bash
npx serve .
# or
python -m http.server 8000
```
