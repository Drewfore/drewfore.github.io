# drewfore.github.io

A GitHub Pages Jekyll portfolio inspired by the Akio layout and design system: asymmetric hero, Works showcase collection, Testimonials, Writing blog with tag filtering, and light/dark mode (`Rubik` typography, `#4d41e0` light accent, `#2a757f` dark accent).

## Structure

- `_config.yml` — Site title, author details, navigation, social links, logos, testimonials, and collections
- `_layouts/` — `default`, `page`, `work`, and `post` templates
- `_includes/` — Modular sections (`hero`, `logos`, `works-section`, `testimonials`, `writing-section`, `header`, `footer`)
- `_sass/` — SCSS partials (`_variables`, `_base`, `_header`, `_sections`) compiled by `assets/css/main.scss`
- `_works/` — Portfolio projects rendered at `/work/<slug>/`
- `_posts/` — Blog articles rendered at `/blog/<slug>/`
- `assets/js/main.js` — Vanilla JS theme switcher, mobile menu, scroll reveal, back-to-top button, and image zoom

## Customize

1. Update your bio, links, logos, and testimonials in `_config.yml`.
2. Replace placeholder SVGs in `assets/images/` with your own photos/screenshots.
3. Add or edit Markdown files in `_works/` and `_posts/`.
4. Set `contact.form_action` in `_config.yml` to your Formspree URL to enable the `/contact/` form.

## Deploy on GitHub Pages

Push to your `master` (or `main`) branch on GitHub (`Drewfore/drewfore.github.io`). GitHub Pages builds Jekyll sites automatically without any extra CI workflow.
