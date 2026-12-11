---

layout: archive
title: "Teaching"
description: "Teaching by Dr Rahmat Ullah at the University of Essex, the University of Edinburgh and Iqra National University."
permalink: /teaching/
author_profile: true
---

{% include base_path %}

My teaching experience spans undergraduate and postgraduate education across software engineering, embedded systems, and computer science.

---

{% assign teaching_sorted = site.teaching | sort: "date" | reverse %}

{% for post in teaching_sorted %}

## {{ post.title }}

**{{ post.type }}**
{{ post.venue }}
{% if post.period %}{{ post.period }}{% else %}{{ post.date | date: "%Y" }}{% endif %} — {{ post.location }}

{{ post.content }}

---

{% endfor %}
