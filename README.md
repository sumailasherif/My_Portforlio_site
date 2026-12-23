# Sherif Mohammed Sumaila — Portfolio & Blog

Personal portfolio and blog of Sherif Mohammed Sumaila, published with GitHub Pages.

**Live site:** https://sumailasherif.github.io/My_Portforlio_site/

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Portfolio: hero, 8 project case studies (modal), community work, about, experience, education, skills, recommendations, offline life, contact |
| `blog.html` | Blog: featured essay, searchable/filterable post grid, article reader modal with shareable `#post/<id>` links, newsletter form |
| `404.html` | Custom GitHub Pages "not found" page |
| `sitemap.xml`, `robots.txt` | Search-engine discovery |

## Structure

```
index.html
blog.html
404.html
sitemap.xml
robots.txt
assets/
  styles.css        # Portfolio styles (design tokens, sections, modal, responsive)
  blog.css          # Blog-specific styles
  main.js           # Nav, scroll UI, reveal animations, project filter + modal, contact form
  blog.js           # Post data, blog rendering, search/filter, reader modal, newsletter
  vendor/
    lenis.min.js            # Self-hosted smooth-scroll library (v1.1.20)
    bootstrap-icons.css     # Trimmed icon CSS (only the 40 icons used on the site)
    fonts/bootstrap-icons.woff2
  img/              # Optimised WebP images, logos, certificates (all referenced)
```

## Forms

Both the contact form (portfolio) and newsletter form (blog) submit via
[FormSubmit](https://formsubmit.co/) AJAX to `sumailasherif@gmail.com`.

- **One-time activation:** the first live submission triggers a confirmation email
  from FormSubmit to `sumailasherif@gmail.com`. Click the link in that email to
  activate delivery. Until then, the contact form falls back to opening the
  visitor's email client (`mailto:`), and the newsletter shows a plain error
  message asking them to email directly.
- No API keys or accounts are required.

## Local preview

Open `index.html` directly in a browser, or serve the folder locally:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000/.

## Deployment

The site deploys automatically from the `main` branch via GitHub Pages. To publish changes:

```powershell
git add .
git commit -m "Describe your change"
git push
```

## Notes

- Project images are lazy-loaded below the fold; the first two previews load eagerly.
- Fonts come from Google Fonts (Inter 400–800 + Instrument Serif). Everything else is self-hosted.
- Articles are stored in `POSTS` inside `assets/blog.js`. Each post opens at `blog.html#post/<id>`.

## Photo credits

Several stock photos were added from [Unsplash](https://unsplash.com) under the Unsplash License (free to use, no attribution required — credited here as a courtesy):

| File | Photographer |
| --- | --- |
| `blog-electric-delivery.webp` | Rowan Freeman |
| `blog-study-notes.webp` | Kyle Gregory Devaras |
| `blog-classroom-math.webp` | Tra Nguyen |
| `blog-morning-habits.webp` | Aaron Burden |
| `blog-analytics-charts.webp` | Luke Chesser |
| `blog-student-pitch.webp` | Alexandre Pellaes |
| `offline-movies.webp` | Jake Hills |
