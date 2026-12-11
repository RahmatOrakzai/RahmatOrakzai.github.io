---
layout: splash
permalink: /
title: "Dr Rahmat Ullah"
description: "Lecturer in Computer Science at the University of Essex researching healthcare AI, computational imaging, biomedical signal processing, and digital health."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<div class="research-home" id="research-home">
  <header class="research-home__hero">
    <div>
      <p class="research-home__role">Dr Rahmat Ullah · Lecturer in Computer Science, University of Essex</p>
      <h1>AI and sensing for healthcare</h1>
      <p>I develop ways to measure changes in the brain and body, from microwave imaging for Alzheimer’s research to computer vision for physiotherapy and independent living.</p>
      <div class="research-home__actions">
        <a class="btn btn--primary" href="#featured-research">Explore research</a>
        <a class="btn" href="{{ '/cv/' | relative_url }}">View CV</a>
      </div>
    </div>
    <div class="research-home__portrait">
      <img src="{{ '/images/profile.jpg' | relative_url }}" alt="Dr Rahmat Ullah" width="2072" height="2173" fetchpriority="high">
    </div>
  </header>

  <nav class="research-home__nav" aria-label="On this page">
    <a href="#featured-research">Research</a>
    <a href="#research-publications">Publications</a>
    <a href="#work-with-me">Contact</a>
  </nav>

  <section id="featured-research">
    <h2>Featured research</h2>
    <div class="research-home__projects">
      <article class="research-home__project">
        <img src="{{ '/images/DMAS%20vs%20DAS.jpg' | relative_url }}" alt="Experimental phantom and microwave images reconstructed using DAS and DMAS" loading="lazy" decoding="async">
        <div>
          <h3>Microwave imaging for Alzheimer’s research</h3>
          <p>Can microwave signals help measure changes in brain structure? This project compares reconstruction methods using an experimental model.</p>
          <a href="{{ '/projects/microwave-alzheimers-monitoring/' | relative_url }}">Explore the imaging research</a>
        </div>
      </article>
      <article class="research-home__project">
        <img src="{{ '/images/physio-pose.png' | relative_url }}" alt="Body landmarks tracked for physiotherapy movement scoring" loading="lazy" decoding="async">
        <div>
          <h3>Movement scoring for physiotherapy</h3>
          <p>Can a camera provide feedback on rehabilitation exercises? This project uses pose estimation to compare movement with an exercise demonstration.</p>
          <a href="{{ '/projects/action-scoring-physiotherapy/' | relative_url }}">Explore the movement scoring research</a>
        </div>
      </article>
    </div>
    <p><a href="{{ '/projects/' | relative_url }}">All research projects</a></p>
  </section>

  <section id="research-publications">
    <h2>Publications</h2>
    {% assign yearly_publications = site.publications | group_by_exp: "publication", "publication.date | date: '%Y'" | sort: "name" | reverse %}
    {% assign latest_years = yearly_publications | slice: 0, 6 | reverse %}
    {% assign peak = 1 %}
    {% for year in latest_years %}
      {% assign count = year.items | size %}
      {% if count > peak %}{% assign peak = count %}{% endif %}
    {% endfor %}
    {% if latest_years.size > 0 %}
      <div class="research-home__publication-grid">
        <div>
          <h3>Research outputs by year</h3>
          <div class="research-home__chart" aria-label="Recent publication years">
            {% for year in latest_years %}
              {% assign count = year.items | size %}
              {% assign height = count | times: 100 | divided_by: peak %}
              <div class="research-home__column">
                <span class="research-home__bar-track" aria-hidden="true">
                  <span class="research-home__bar" style="--bar-height: {{ height }}%"></span>
                </span>
                <span class="research-home__year-label">
                  <span>{{ year.name }}</span>
                  <strong>{{ count }}</strong>
                </span>
                <button type="button" class="research-home__year-button" aria-label="{{ year.name }}, {{ count }} publications" aria-controls="research-year-{{ year.name }}" aria-pressed="{{ forloop.last }}" hidden></button>
              </div>
            {% endfor %}
          </div>
        </div>
        <div class="research-home__papers" aria-live="polite">
          {% for year in latest_years %}
            {% assign recent_papers = year.items | sort: "date" | reverse %}
            <div id="research-year-{{ year.name }}" data-publication-year{% unless forloop.last %} hidden{% endunless %}>
              <h3>Selected from {{ year.name }}</h3>
              <ul>
                {% for paper in recent_papers limit: 3 %}
                  <li>
                    <a href="{{ paper.url | relative_url }}">{{ paper.title | escape_once }}</a>
                    {% if paper.venue and paper.venue != empty %}<span>{{ paper.venue | escape_once }}</span>{% endif %}
                  </li>
                {% endfor %}
              </ul>
            </div>
          {% endfor %}
          <a href="{{ '/publications/' | relative_url }}">Browse all publications</a>
        </div>
      </div>
    {% else %}
      <p><a href="{{ '/publications/' | relative_url }}">Browse all publications</a></p>
    {% endif %}
  </section>

  <section id="work-with-me">
    <h2>Work with me</h2>
    <p>I welcome enquiries from prospective students and collaborators in biomedical signal processing, microwave imaging, digital health, and machine learning.</p>
    <div class="research-home__actions">
      <a class="btn btn--primary" href="mailto:rahmat.ullah@essex.ac.uk">Email me</a>
      <a class="btn" href="https://scholar.google.com/citations?user=r3q7Re0AAAAJ&amp;hl=en">Google Scholar</a>
      <a class="btn" href="https://www.essex.ac.uk/people/ULLAH03304/Rahmat-Ullah">Essex profile</a>
    </div>
    <details>
      <summary>Academic background</summary>
      <p>I am a Fellow of the Higher Education Academy. I completed my PhD in Engineering at the University of Edinburgh, where I developed microwave imaging and signal-processing methods in collaboration with the Centre for Clinical Brain Sciences.</p>
      <p>Before joining Essex, I was a Research and Development Associate at the University of South Wales and a Teaching Assistant at the University of Edinburgh. I hold an MSc in Software Engineering from COMSATS University Islamabad and a BS in Information Technology from the University of Malakand.</p>
    </details>
  </section>
</div>
<script src="{{ '/assets/js/research-home.js' | relative_url }}" defer></script>