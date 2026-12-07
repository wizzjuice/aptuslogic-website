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

Deployed on Netlify (site `aptuslogic`). To publish changes, run this from this folder:
`npx netlify-cli deploy --prod --dir .`

## Notes

1. **Contact form.** Submissions go to Netlify Forms (form name `contact`). Set up email
   notifications in the Netlify dashboard under Forms.
2. **Domain.** The canonical URLs, Open Graph tags, `robots.txt` and `sitemap.xml` assume
   `https://aptuslogic.com.au`. Update them if your domain is different.
3. **Privacy policy.** Review `privacy.html`.
