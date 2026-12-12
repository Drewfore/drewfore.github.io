---
layout: post
title: "Designing fast static sites with Jekyll"
date: 2026-10-12
image: /assets/images/post-1.svg
tags: [jekyll, web, performance]
---

Static sites remain one of the simplest, fastest ways to publish work on the web. With Jekyll and GitHub Pages, you get Markdown content, clean Liquid templates, SCSS compilation, and zero runtime server maintenance.

## Why static works well for portfolios

- Instant page loads and predictable caching.
- Plain-text Markdown files tracked in Git.
- Easy to customize themes, collections, and layouts over time.

```yaml
collections:
  works:
    output: true
    permalink: /work/:title/
```

Swap in your own posts in the `_posts/` directory using the `YYYY-MM-DD-title.md` naming convention.
