---
layout: archive
title: "Research Projects"
description: "Research projects by Dr Rahmat Ullah: microwave imaging for Alzheimer’s monitoring, movement scoring for physiotherapy, elderly-care monitoring and data-centre modelling."
permalink: /projects/
author_profile: true
---

{% include base_path %}

My research projects focus on artificial intelligence, computational imaging, and digital health technologies, with applications in neurodegenerative disease monitoring, assistive technologies, and intelligent sensing systems.

---

{% for post in site.projects reversed %}
  {% include archive-single.html %}
{% endfor %}
