---
layout: page
title: Writing
description: Notes on spatial architecture, GIS platforms, and geospatial data engineering.
permalink: /blog/
---

<div class="article-list">
  {% for post in site.posts %}
    <article class="article">
      {% if post.image %}
        <a class="article__image" href="{{ post.url | relative_url }}">
          <img src="{{ post.image | relative_url }}" alt="{{ post.title }}" loading="lazy">
        </a>
      {% endif %}
      <div class="article__content">
        {% if post.tags.size > 0 %}
          <div class="article-tags__box">
            {% for tag in post.tags %}
              <a href="{{ '/tags/?tag=' | append: tag | relative_url }}" class="article__tag">{{ tag }}</a>
            {% endfor %}
          </div>
        {% endif %}
        <h2 class="article__title">
          <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
        </h2>
        <p class="article__excerpt">{{ post.excerpt | strip_html | truncatewords: 30 }}</p>
      </div>
    </article>
  {% endfor %}
</div>
