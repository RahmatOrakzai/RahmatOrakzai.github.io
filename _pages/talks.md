---
layout: archive
title: "Talks and Presentations"
description: "Conference presentations and invited talks by Dr Rahmat Ullah on AI for healthcare, microwave sensing and software engineering."
permalink: /talks/
author_profile: true
---

My conference presentations and invited talks cover AI for healthcare, microwave sensing and software engineering.

{% assign categories = "invited,conference" | split: "," %}
{% for category in categories %}
  {% assign talks = site.talks | where: "type", category | sort: "date" | reverse %}
  {% if talks.size > 0 %}
<section class="talks-list">
  <h2>{% if category == 'invited' %}Invited talks and guest lectures{% else %}Conference presentations{% endif %}</h2>
  {% for talk in talks %}
    <article class="talk-row">
      <time datetime="{{ talk.date | date: '%Y-%m-%d' }}">{{ talk.date | date: "%-d %b %Y" }}</time>
      <div>
        <h3>{{ talk.title | escape_once }}</h3>
        <p class="venue">{{ talk.venue | escape_once }} · {{ talk.location | escape_once }}</p>
        {{ talk.content | markdownify }}
        {% if talk.doi %}<a href="https://doi.org/{{ talk.doi }}">Conference paper ↗</a>{% endif %}
      </div>
    </article>
  {% endfor %}
</section>
  {% endif %}
{% endfor %}
