---
layout: post
title: "Notes on keeping CSS maintainable"
date: 2026-08-24
image: /assets/images/post-2.svg
tags: [css, design, workflow]
---

Good stylesheets rely on a small set of consistent tokens: colors, spacing, font sizes, and breakpoints. Using CSS custom properties makes light and dark themes straightforward without duplicating component rules.

Keep selectors shallow, group related rules in `_sass/` partials, and let the browser handle layout with Flexbox and CSS Grid.
