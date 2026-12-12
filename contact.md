---
layout: page
title: Contact
description: Get in touch about projects, collaborations, or questions.
permalink: /contact/
---

{% if site.contact.form_action != "" %}
<form class="contact-form" action="{{ site.contact.form_action }}" method="POST">
  <div class="form-group">
    <label for="contact-name">Your name</label>
    <input class="form-input" id="contact-name" type="text" name="name" placeholder="Name" required>
  </div>
  <div class="form-group">
    <label for="contact-email">Your email</label>
    <input class="form-input" id="contact-email" type="email" name="_replyto" placeholder="you@example.com" required>
  </div>
  <div class="form-group">
    <label for="contact-message">Message</label>
    <textarea class="form-input" id="contact-message" name="message" rows="6" placeholder="Write your message..." required></textarea>
  </div>
  <div>
    <button class="button button--primary" type="submit">Send message</button>
  </div>
</form>
{% else %}
<p>You can email me directly at <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a> or connect on <a href="https://github.com/Drewfore" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
<p><small>Tip: add a Formspree endpoint to <code>contact.form_action</code> in <code>_config.yml</code> to enable the contact form.</small></p>
{% endif %}
