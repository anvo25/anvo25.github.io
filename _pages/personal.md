---
layout: page
permalink: /personal/
title: misc
nav: true
nav_order: 6
---

<h2>a name</h2>

My full Vietnamese name is **Võ Khánh An**. Vietnamese names are written family name first, so Võ is my family name and An is my given name. The name was a spontaneous thought of my dad's during a naming discussion with my mom. That said, *An* does carry meaning: it means _peaceful_ in Vietnamese.

<hr>

<h2>places i have been</h2>

I was born in _Sai Gon_ but grew up mostly in _Ca Mau_, the southernmost province of Vietnam. It is famous for Ca Mau Cape, the southern tip of mainland Vietnam, a bit like the Cape of Good Hope.

_Sai Gon_ &amp; _Ca Mau_ (Vietnam), _Daejeon_ (South Korea), _Abu Dhabi_ (UAE), and _Ann Arbor_ (USA) are places I have called <span style="color: var(--global-theme-color); font-weight: 500; white-space: nowrap;">home <i class="fa-solid fa-house-chimney fa-sm"></i></span>, at least for a while.

I love to travel. So far I have been to 10 different countries: Vietnam, South Korea, Japan, Canada, UAE, Oman, Thailand, the US, Hungary, and Turkey. Each place has taught me a lot of lessons. In October 2026 I set foot in Europe for the first time, for EMNLP in Budapest, with a one-day stop in Istanbul on the way. A trip I will always remember.

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css" crossorigin=""/>
<script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js" crossorigin=""></script>

<div id="travel-map" style="height: 480px; border-radius: 8px; margin: 1.5rem 0; z-index: 0;"></div>

<script>
document.addEventListener("DOMContentLoaded", function () {
  var map = L.map("travel-map", {
    center: [25, 90],
    zoom: 3,
    scrollWheelZoom: true,
    // let the map wrap around the globe: pan east/west past the edge and the
    // world (markers included) comes back around instead of running out.
    worldCopyJump: true
  });

  // Keyless basemaps. Esri's light gray canvas splits the map into a base layer
  // and a separate labels layer, so place names need both. If Esri ever stops
  // serving, fall back to standard OpenStreetMap tiles (labels already baked in).
  var esri = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";

  var base = L.tileLayer(esri + "World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>',
    maxZoom: 16
  }).addTo(map);
  base.setZIndex(1);

  var labels = L.tileLayer(esri + "World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 16
  }).addTo(map);
  labels.setZIndex(2);

  var usedFallback = false;
  base.on("tileerror", function () {
    if (usedFallback) return;
    usedFallback = true;
    map.removeLayer(base);
    map.removeLayer(labels);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);
  });

  var style = {
    radius: 9,
    fillColor: "#4a90d9",
    color: "#2c6fad",
    weight: 2,
    opacity: 1,
    fillOpacity: 0.8
  };

  var places = [
    { name: "Vietnam", lat: 10.8231, lng: 106.6297, note: "Born in Sai Gon, raised in Ca Mau." },
    { name: "South Korea", lat: 36.351, lng: 127.384, note: "MS at KAIST in Daejeon." },
    { name: "Japan", lat: 35.6762, lng: 139.6503, note: "Visited Tokyo for a workshop." },
    { name: "UAE", lat: 24.4539, lng: 54.3773, note: "Research Engineer at MBZUAI in Abu Dhabi." },
    { name: "Canada", lat: 49.2827, lng: -123.1207, note: "9 days in Vancouver at ICML." },
    { name: "Oman", lat: 23.5880, lng: 58.3829, note: "Muscat, where desert meets sea and mountainous land." },
    { name: "Thailand", lat: 12.9236, lng: 100.8825, note: "Jomtien beach at Pattaya, a relaxing time." },
    { name: "United States", lat: 42.2808, lng: -83.7430, note: "PhD at the University of Michigan in Ann Arbor." },
    { name: "Hungary", lat: 47.4979, lng: 19.0402, note: "Budapest for EMNLP 2026, my first time in Europe." },
    { name: "Turkey", lat: 41.0082, lng: 28.9784, note: "One unforgettable day in Istanbul, between two continents." }
  ];

  places.forEach(function (p) {
    L.circleMarker([p.lat, p.lng], style)
      .addTo(map)
      .bindPopup("<strong>" + p.name + "</strong><br>" + p.note);
  });
});
</script>

<hr>

<h2>communities</h2>

I am a member of the [VEF 2.0](https://vef2.org/) 2026 cohort, a selective network of Vietnamese PhD students and researchers in the US. It grew out of the Vietnam Education Foundation, a US federal agency that funded Vietnamese students in US graduate programs from 2003 to 2016.

I was also a [Hyundai CMK Global Scholar](https://www.cmkfoundation-globalscholarship.org/) during my MS at KAIST. The Hyundai Motor Chung Mong-Koo Foundation started this scholarship in 2020 for outstanding graduate students from 15 countries, mostly in ASEAN. It fully funded my study and connected me with other scholars through networking programs such as summer camps and Korean culture trips.
