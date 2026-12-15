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
  <header class="profile">
    <div class="profile-intro">
      <h1>{{ site.author.name }}</h1>
      <p class="appointment">Lecturer in Computer Science, <a href="{{ site.author.uri }}">University of Essex</a></p>
    </div>
    <img class="portrait" src="{{ '/images/profile.jpg' | relative_url }}" alt="{{ site.author.name }}" width="800" height="839" fetchpriority="high">
    <div class="profile-bio">
      <p>I study how AI and biomedical sensing can help us monitor changes in the brain and body. My research spans microwave imaging for Alzheimer’s disease, movement analysis for rehabilitation, and technologies for independent living.</p>
      <p>I earned my PhD in Engineering at the University of Edinburgh, where I worked with the Centre for Clinical Brain Sciences.</p>
      <nav class="profile-links" aria-label="Contact and academic profiles">
        <a class="email" href="mailto:{{ site.author.email }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i>Email</a>
        <a href="{{ site.author.googlescholar | escape }}"><i class="ai ai-google-scholar" aria-hidden="true"></i>Google Scholar</a>
        <a href="{{ site.author.orcid }}"><i class="fab fa-orcid" aria-hidden="true"></i>ORCID</a>
        <a href="{{ '/cv/' | relative_url }}"><i class="fa-solid fa-file-lines" aria-hidden="true"></i>View CV</a>
      </nav>
    </div>
  </header>

  <section id="featured-research">
    <div class="section-heading">
      <h2>Research areas</h2>
      <a href="{{ '/projects/' | relative_url }}">All projects <span aria-hidden="true">→</span></a>
    </div>
    <div class="research-areas">
      <a class="area" href="{{ '/projects/microwave-alzheimers-monitoring/' | relative_url }}">
        <span class="area-art imaging" aria-hidden="true"></span>
        <h3>Microwave brain imaging</h3>
        <p>Can radar signals reveal changes in brain structure associated with Alzheimer’s disease?</p>
      </a>
      <a class="area" href="{{ '/projects/action-scoring-physiotherapy/' | relative_url }}">
        <span class="area-art motion" aria-hidden="true"></span>
        <h3>Digital rehabilitation</h3>
        <p>How can computer vision give people feedback on their movements during physiotherapy?</p>
      </a>
      <a class="area" href="{{ '/projects/elderly-monitoring-ai/' | relative_url }}">
        <span class="area-art living" aria-hidden="true"></span>
        <h3>Independent living</h3>
        <p>Can changes in everyday activity help identify when an older adult may need support?</p>
      </a>
    </div>
  </section>

  <section id="research-publications">
    <div class="section-heading">
      <h2>Publications</h2>
      <a href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">→</span></a>
    </div>
    {% assign years = site.publications | group_by_exp: "paper", "paper.date | date: '%Y'" | sort: "name" %}
    {% assign selected = site.publications | where: "highlight", true | sort: "date" | reverse %}
    {% assign peak = 1 %}
    {% for year in years %}
      {% assign count = year.items | size %}
      {% if count > peak %}{% assign peak = count %}{% endif %}
    {% endfor %}
    {% if years.size > 0 %}
      <div class="publication-browser">
        <div>
          <h3>Research outputs by year</h3>
          <div class="year-chart" role="group" aria-label="Choose a publication year">
            {% for year in years %}
              {% assign count = year.items | size %}
              {% assign height = count | times: 100 | divided_by: peak %}
              <button type="button" class="year" aria-label="{{ year.name }}, {{ count }} research outputs" aria-controls="research-year-{{ year.name }}" aria-pressed="{% if selected.size == 0 and forloop.last %}true{% else %}false{% endif %}" disabled>
                <span class="bar" style="--bar-height: {{ height }}%"><strong>{{ count }}</strong></span>
                <span class="year-label">{{ year.name }}</span>
              </button>
            {% endfor %}
          </div>
          {% if selected.size > 0 %}
            <button type="button" class="show-selected" aria-controls="selected-papers" hidden>Show selected publications</button>
          {% endif %}
        </div>
        <div class="papers" aria-live="polite">
          {% if selected.size > 0 %}
            <div id="selected-papers" data-publication-year>
              <h3>Selected publications</h3>
              <ul>
                {% for paper in selected %}
                  {% include home-paper.html %}
                {% endfor %}
              </ul>
            </div>
          {% endif %}
          {% for year in years %}
            {% assign papers = year.items | sort: "date" | reverse %}
            <div id="research-year-{{ year.name }}" data-publication-year{% if selected.size > 0 or forloop.last == false %} hidden{% endif %}>
              <h3>Publications in {{ year.name }}</h3>
              <ul>
                {% for paper in papers limit: 3 %}
                  {% include home-paper.html %}
                {% endfor %}
              </ul>
              {% if papers.size > 3 %}
                <details>
                  <summary>More from {{ year.name }} ({{ papers.size | minus: 3 }})</summary>
                  <ul>
                    {% for paper in papers offset: 3 %}
                      {% include home-paper.html %}
                    {% endfor %}
                  </ul>
                </details>
              {% endif %}
            </div>
          {% endfor %}
        </div>
      </div>
    {% endif %}
  </section>

  <section id="work-with-me" class="contact">
    <div>
      <h2>Collaboration &amp; supervision</h2>
      <p>I welcome enquiries from prospective students and collaborators working on biomedical signal processing, microwave imaging, machine learning, and digital health.</p>
      <a href="mailto:{{ site.author.email }}">{{ site.author.email }} <span aria-hidden="true">↗</span></a>
    </div>
    <details>
      <summary>Academic background</summary>
      <p>I am a Fellow of the Higher Education Academy. Before joining Essex, I was a Research and Development Associate at the University of South Wales and a Teaching Assistant at the University of Edinburgh.</p>
      <p>I hold a PhD in Engineering from the University of Edinburgh, an MSc in Software Engineering from COMSATS University Islamabad, and a BS in Information Technology from the University of Malakand.</p>
      <a href="{{ '/cv/' | relative_url }}">Full CV <span aria-hidden="true">→</span></a>
    </details>
  </section>
</div>
<script src="{{ '/assets/js/research-home.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
