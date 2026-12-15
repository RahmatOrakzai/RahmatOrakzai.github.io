---
layout: archive
title: "Publications"
description: "Journal articles, conference papers, datasets and theses by Dr Rahmat Ullah on microwave imaging, healthcare AI and biomedical signal processing."
permalink: /publications/
author_profile: true
---

My research focuses on biomedical sensing, AI for healthcare, computational imaging and human activity analysis. [Google Scholar ↗]({{ site.author.googlescholar }})

{% assign years = site.publications | group_by_exp: "paper", "paper.date | date: '%Y'" | sort: "name" %}
{% assign peak = 1 %}
{% assign journals = 0 %}
{% assign conferences = 0 %}
{% assign datasets = 0 %}
{% assign theses = 0 %}
{% capture bibliography %}
  {% for year in years reversed %}
    {% assign count = year.items | size %}
    {% if count > peak %}{% assign peak = count %}{% endif %}
    {% assign papers = year.items | sort: "date" | reverse %}
    <section class="paper-group" data-year="{{ year.name }}">
      <h2 id="papers-{{ year.name }}">{{ year.name }}</h2>
      {% for paper in papers %}
        {% assign venue = paper.venue | downcase %}
        {% if paper.type == 'conference' %}
          {% assign kind = 'conference' %}
          {% assign conferences = conferences | plus: 1 %}
        {% elsif paper.type == 'thesis' %}
          {% assign kind = 'thesis' %}
          {% assign theses = theses | plus: 1 %}
        {% elsif paper.type == 'dataset' or venue == 'data in brief' %}
          {% assign kind = 'dataset' %}
          {% assign datasets = datasets | plus: 1 %}
        {% else %}
          {% assign kind = 'journal' %}
          {% assign journals = journals | plus: 1 %}
        {% endif %}
        <article class="paper" data-kind="{{ kind }}"{% if paper.highlight %} data-selected{% endif %}>
          <h3><a href="{{ paper.url | relative_url }}">{{ paper.title | escape_once }}</a></h3>
          <p class="venue">{{ paper.venue | escape_once }}</p>
          <div class="paper-links">
            {% if paper.paperurl %}
              <a href="{{ paper.paperurl | escape }}">{% if kind == 'thesis' %}View thesis{% elsif paper.paperurl contains 'doi.org' %}DOI{% else %}View paper{% endif %} <span aria-hidden="true">↗</span></a>
            {% endif %}
            {% if paper.slidesurl %}<a href="{{ paper.slidesurl | escape }}">Slides</a>{% endif %}
            {% if paper.bibtexurl %}<a href="{{ paper.bibtexurl | escape }}">BibTeX</a>{% endif %}
            {% if paper.citation %}
              <details>
                <summary>Citation</summary>
                <p>{{ paper.citation | escape_once }}</p>
              </details>
            {% endif %}
          </div>
        </article>
      {% endfor %}
    </section>
  {% endfor %}
{% endcapture %}

<div class="bibliography">
  <section class="output-summary" aria-label="Publication overview">
    <div class="output-counts">
      <p><strong>{{ site.publications | size }}</strong> research outputs</p>
      <dl>
        <div><dt>Journal articles</dt><dd>{{ journals }}</dd></div>
        <div><dt>Conference papers</dt><dd>{{ conferences }}</dd></div>
        <div><dt>Data articles</dt><dd>{{ datasets }}</dd></div>
        <div><dt>Theses</dt><dd>{{ theses }}</dd></div>
      </dl>
    </div>
    <div class="year-chart" role="group" aria-label="Filter research outputs by year">
      {% for year in years %}
        {% assign count = year.items | size %}
        {% assign height = count | times: 100 | divided_by: peak %}
        <button class="year" type="button" data-year="{{ year.name }}" aria-pressed="false" aria-label="{{ year.name }}, {{ count }} research outputs" disabled>
          <span class="bar" style="--bar-height: {{ height }}%"><strong>{{ count }}</strong></span>
          <span class="year-label">{{ year.name }}</span>
        </button>
      {% endfor %}
    </div>
  </section>
  <div class="paper-filters" hidden>
    <div class="paper-controls">
      <input type="search" aria-label="Search publications" placeholder="Search by title, author or venue">
      <select aria-label="Publication type">
        <option value="">All types</option>
        <option value="journal">Journal articles</option>
        <option value="conference">Conference papers</option>
        <option value="dataset">Data articles</option>
        <option value="thesis">Theses</option>
      </select>
      <label><input type="checkbox"> Selected work</label>
    </div>
    <div class="paper-status">
      <span role="status"></span>
      <button type="button" hidden>Clear filters</button>
    </div>
  </div>
  {{ bibliography }}
</div>
<script defer src="{{ '/assets/js/publications.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
