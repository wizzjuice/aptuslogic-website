# Aptus Logic website

Static site. There's no build step: upload the contents of this folder to any static host
(Netlify, Cloudflare Pages, Vercel, GitHub Pages, cPanel, S3).

```
index.html      Home page (all main sections)
privacy.html    Privacy policy (template, so review it before going live)
404.html        Not-found page (most hosts pick this up automatically)
css/styles.css  All styles (brand colours are at the top, with dark mode)
js/main.js      Mobile menu, section highlighting, scroll reveal, contact form
assets/         logo.svg (header, footer and favicon)
robots.txt, sitemap.xml
```

## Preview locally

```
cd website
python -m http.server 8000
```
Then open http://localhost:8000

## Hosting

Hosted on GitHub Pages from the `main` branch. To publish changes, commit and push to `main`;
the site updates within a minute or two. `CNAME` sets the custom domain, and `.nojekyll`
makes GitHub serve the files as they are.

## Notes

1. **Contact form.** With `data-endpoint` empty, the form opens the visitor's email app with the
   message filled in. To receive messages directly, create a free Formspree form and put its URL in
   `data-endpoint` on `<form id="contact-form">` in `index.html`.
2. **Domain.** The canonical URLs, Open Graph tags, `robots.txt` and `sitemap.xml` assume
   `https://aptuslogic.com.au`. Update them if your domain is different.
3. **Privacy policy.** Review `privacy.html`.
