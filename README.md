# SehatLink: Lab 2 student website

Five-page static website for **Lab 2: Website Development**, Master of Arts in Digital Media and Global Communications, University of Niagara Falls Canada. The theme is the capstone project **SehatLink**, a conceptual diaspora family health app.

Stack: static HTML5, Bootstrap 5 (CDN), custom CSS with CSS variables, vanilla JavaScript. No framework, build step or backend.

## Files

```
index.html        Home
about.html        About the student and the site's objectives
topic.html        Content page 1: explore SehatLink (flow diagram, demo, video, risks)
case-study.html   Content page 2: Canada's rural and senior digital divide
resources.html    Annotated resource list
404.html          Custom "page not found"
css/style.css     All custom styles and CSS variables (palette, fonts)
js/main.js        Font-size toggle, language switcher, demo reading screen
assets/img/       WebP images and favicon.svg
DESIGN_NOTES.md   Design decisions mapped to principles, elements and course themes
```

## Run locally

Open `index.html` in a browser, or serve the folder (for example `php -S 127.0.0.1:8080` or `python -m http.server 8080`) and visit `http://127.0.0.1:8080/`. An internet connection is needed for Bootstrap, Google Fonts and the YouTube video.

## Deploy

### Netlify
1. Drag and drop the project folder onto <https://app.netlify.com/drop>, or connect the repository.
2. Leave the build command empty and set the publish directory to the repository root (`/`).
3. Netlify automatically serves `404.html` for unknown URLs.

### GitHub Pages
1. Push the folder contents to a GitHub repository (files at the repository root).
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
3. The site is published at `https://<username>.github.io/<repository>/`. GitHub Pages serves `404.html` for unknown URLs.

Note: `404.html` uses root-relative paths (`/css/style.css`, `/index.html`) so it works at any URL depth. On a *project* GitHub Pages site (a `/<repository>/` sub-path) these root-relative paths will not resolve. In that case either use a custom domain or a `<username>.github.io` repository, or change the paths in `404.html` to start with `/<repository>/`.

## Placeholders to replace

Search the project for `[` to find them all.

| Placeholder | Where | Replace with |
| --- | --- | --- |
| `[STUDENT FULL NAME]` | `about.html` | Your full name |
| `[2-3 LINE BACKGROUND]` | `about.html` | A 2–3 line personal and academic background |
| `[COURSE NAME]` | Footer of all six HTML pages | Your course name (for example “Digital Media and Global Communications Lab 2”) |
| Placeholder portrait | `about.html`, `assets/img/student-placeholder.webp` | Your own photo as WebP (keep the `alt` text meaningful) |

The `.placeholder` highlight class (yellow background) in `css/style.css` can be removed from the footer and About page once the text is final.

## Images and credits

All images in `assets/img/` are original illustrations created for this project (WebP, under 25 KB each), so no third-party licence is needed. If you swap in Unsplash or Pexels photos:
- convert them to WebP (for example with Squoosh at <https://squoosh.app/>), keep each under about 150 KB, and give them `width`, `height`, descriptive `alt` text and `loading="lazy"` (except the hero image);
- add a credit line to the **Credits** list in the footer of every page (photographer, source, licence).

## Language switcher

`data-en`, `data-pa` and `data-hi` attributes on the navbar links and on the home page headline and tagline hold the translations. The Punjabi and Hindi text was drafted for this lab and should be checked by a fluent speaker before submission. To translate another element, add the three data attributes and keep the English text as the element's content.

## Checks performed

- Responsive layout checked at 360, 768 and 1280 px (no horizontal scrolling, including at the largest A+ text size).
- No console errors on any page; each page is well under 1 MB (about 450–750 KB including Bootstrap and fonts; the YouTube player loads separately and lazily).
- All internal links resolve. External links were opened in a browser on 28 November 2026.
- Note: the DOI link for *Spreadable Media* resolves to a publisher page (De Gruyter Brill) that shows a human-verification check, so automated link checkers may report it as blocked.
