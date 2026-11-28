---
layout: page
permalink: /publications/
title: research
description:
nav: true
nav_order: 1
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div id="tagbar" style="margin: 0.6rem 0 0.4rem;">
{% assign alltags = "All,AI Safety,Interpretability,Multimodal,Evaluation,NLP,Computer Vision,AutoML,Evolutionary Computation" | split: "," %}
{% for t in alltags %}<span class="tagchip" data-tag="{{ t }}">{{ t }}</span>{% endfor %}
</div>

<style>
#tagbar .tagchip { cursor: pointer; display: inline-block; font-size: 0.8rem; font-weight: 600; color: var(--global-theme-color); border: 1px solid var(--global-theme-color); border-radius: 999px; padding: 0.1em 0.7em; margin: 0 0.35em 0.4em 0; }
#tagbar .tagchip.active { background: var(--global-theme-color); color: #fff; }
</style>

<p style="font-size: 0.85rem;">* equal contribution, † equal advising</p>

<div class="publications">

<h2 class="bibliography-section">Selected work</h2>

{% bibliography --group_by none --query @*[group=selected]* %}

<details style="margin-top: 1.5rem;">
<summary style="font-size: 1.4rem; cursor: pointer;">Other work (neural architecture search)</summary>

{% bibliography --group_by none --query @*[group=other]* %}

</details>

</div>

<script>
function filterTag(t) {
  document.querySelectorAll(".publications ol.bibliography > li").forEach(function (li) {
    var box = li.querySelector(".paper-tags");
    var tags = box ? box.dataset.tags.split(",").map(function (x) { return x.trim(); }) : [];
    li.style.display = t === "All" || tags.indexOf(t) >= 0 ? "" : "none";
  });
  document.querySelectorAll("#tagbar .tagchip").forEach(function (c) { c.classList.toggle("active", c.dataset.tag === t); });
  var det = document.querySelector(".publications details");
  if (det) {
    var any = Array.from(det.querySelectorAll("ol.bibliography > li")).some(function (li) { return li.style.display !== "none"; });
    det.style.display = any ? "" : "none";
    if (t !== "All") det.open = any;
  }
  var h = document.querySelector(".publications h2.bibliography-section");
  var ol = h && h.nextElementSibling;
  while (ol && ol.tagName !== "OL") ol = ol.nextElementSibling;
  if (h && ol) h.style.display = Array.from(ol.children).some(function (li) { return li.style.display !== "none"; }) ? "" : "none";
}
document.addEventListener("click", function (e) {
  var c = e.target.closest(".tagchip");
  if (c) filterTag(c.dataset.tag);
});
document.addEventListener("DOMContentLoaded", function () {
  var t = new URLSearchParams(location.search).get("tag");
  filterTag(t || "All");
});
</script>
