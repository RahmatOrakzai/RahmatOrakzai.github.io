---
layout: archive
title: "Research Projects"
description: "Research projects by Dr Rahmat Ullah: microwave imaging for Alzheimer’s monitoring, movement scoring for physiotherapy, elderly-care monitoring and data-centre modelling."
permalink: /projects/
author_profile: true
---

My work combines computational imaging, machine learning and signal processing to study brain health, rehabilitation and independent living. My earlier research explored energy use in data centres.

<div class="project-index">
  {% assign projects = site.projects | sort: 'date' | reverse %}
  {% for project in projects %}
    <article class="project-row">
      {% if project.artwork %}<span class="area-art {{ project.artwork }}" aria-hidden="true"></span>{% endif %}
      <div>
        <h2><a href="{{ project.url | relative_url }}">{{ project.title | escape_once }}</a></h2>
        <p>{{ project.excerpt | strip_html }}</p>
        <a class="project-link" href="{{ project.url | relative_url }}">View project <span aria-hidden="true">→</span></a>
      </div>
    </article>
  {% endfor %}
</div>
