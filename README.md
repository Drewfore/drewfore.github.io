# drewfore.github.io

A simple, minimal personal portfolio site built with plain HTML, CSS, and vanilla JavaScript — zero build tools required and ready for GitHub Pages.

## Files

- `index.html` — Semantic page structure and content
- `styles.css` — Minimal editorial styling, light/dark theme variables, responsive & print styles
- `script.js` — Theme toggle persistence, copy-email action, and current-year footer update

## Quick Customization

1. **Bio & Intro**: Edit the `#about` section in `index.html`.
2. **Projects**: Replace the starter cards in `#projects` with your real projects, tags, and links.
3. **Experience**: Update the roles, companies, and dates in `#experience`.
4. **Contact**: Replace `hello@example.com` (in both the `mailto:` link and the `data-email` attribute on `#copy-email`) and update the social links in `#contact`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
