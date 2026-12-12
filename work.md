---
layout: page
title: Work
description: Selected geospatial architecture, web mapping, and spatial data engagements.
permalink: /work/
---

<div class="row works__grid">
  {% assign works = site.works | sort: 'date' | reverse %}
  {% for work in works %}
    <article class="work col col-6 col-d-6 col-t-12">
      <div class="work__content">
        <a href="{{ work.url | relative_url }}" class="work__image">
          {% if work.image %}
            <img src="{{ work.image | relative_url }}" alt="{{ work.title }}" loading="lazy">
          {% endif %}
        </a>
        <div class="work__info">
          {% if work.category %}
            <div class="work__category">{{ work.category }}</div>
          {% endif %}
          <h2 class="work__title">
            <a href="{{ work.url | relative_url }}">{{ work.title }}</a>
          </h2>
          {% if work.description %}
            <p class="work__description">{{ work.description }}</p>
          {% endif %}
        </div>
      </div>
    </article>
  {% endfor %}
</div>
