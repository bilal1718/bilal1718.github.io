---
layout: page
permalink: /publications/
title: publications
nav: true
nav_order: 1
---

<!-- The papers and their links live in _data/publications.yml -->

{% assign recent = site.data.publications | where_exp: "paper", "paper.earlier != true" %}
{% assign earlier = site.data.publications | where_exp: "paper", "paper.earlier == true" %}

<div class="paper-list">
  {% for paper in recent %}
    {% include paper.liquid paper=paper %}
  {% endfor %}

  <h2 class="paper-subheading">Earlier work</h2>

{% for paper in earlier %}
    {% include paper.liquid paper=paper %}
{% endfor %}
</div>
