---
layout: archive
title: "Teaching"
description: "Teaching by Dr Rahmat Ullah at the University of Essex, the University of Edinburgh and Iqra National University."
permalink: /teaching/
author_profile: true
---

My undergraduate and postgraduate teaching spans software engineering, embedded systems and neural engineering.

<div class="teaching-list">
  {% assign appointments = site.teaching | sort: "date" | reverse %}
  {% for post in appointments %}
    <section class="appointment-row">
      <span class="period">{{ post.period | default: post.date }}</span>
      <h2>{{ post.title | escape_once }}</h2>
      <p class="venue">{% if post.school %}{{ post.school | escape_once }} · {% endif %}{{ post.location | escape_once }}</p>
      {{ post.content | markdownify }}
    </section>
  {% endfor %}
</div>
