/* =====================================================================
   SITE ENGINE  -  builds the shared header and footer, fills in contact
   details, creates the Store, and powers the enquiry form.
   You normally edit js/config.js and js/products.js instead of this file.
   ===================================================================== */
(function () {
  "use strict";

  // ---------- helpers ----------
  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function waLink(message) {
    return "https://wa.me/" + SITE.whatsapp + (message ? "?text=" + encodeURIComponent(message) : "");
  }

  // ---------- image style from config ----------
  document.documentElement.setAttribute("data-img-style", SITE.imageStyle || "rounded");

  // ---------- header ----------
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var headerHost = document.getElementById("site-header");
  if (headerHost) {
    var links = SITE.nav.map(function (item) {
      var active = item[1].toLowerCase() === page ? ' class="active" aria-current="page"' : "";
      return '<a href="' + esc(item[1]) + '"' + active + ">" + esc(item[0]) + "</a>";
    }).join("");
    headerHost.outerHTML =
      '<header class="site-header"><div class="wrap nav">' +
        '<a class="brand" href="index.html" aria-label="' + esc(SITE.fullName) + ' home">' +
          '<img src="' + esc(SITE.logoIcon) + '" alt=""><span>Robo<b>Jung</b></span></a>' +
        '<button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">&#9776;</button>' +
        '<nav class="nav-links" id="nav-links">' + links +
          '<a class="btn btn-wa btn-sm" data-wa="Hello RoboJung, I would like to know more.">WhatsApp</a>' +
        "</nav></div></header>";
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("nav-links");
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ---------- footer ----------
  var footerHost = document.getElementById("site-footer");
  if (footerHost) {
    var footLinks = SITE.nav.map(function (item) {
      return '<li><a href="' + esc(item[1]) + '">' + esc(item[0]) + "</a></li>";
    }).join("");
    var extra = "";
    if (SITE.youtube) extra += '<li><a href="' + esc(SITE.youtube) + '" target="_blank" rel="noopener">YouTube</a></li>';
    if (SITE.instagram) extra += '<li><a href="' + esc(SITE.instagram) + '" target="_blank" rel="noopener">Instagram</a></li>';
    footerHost.outerHTML =
      '<footer class="site-footer"><div class="wrap">' +
        '<div class="footer-grid">' +
          "<div>" +
            '<img class="footer-logo" src="' + esc(SITE.logoFull) + '" alt="' + esc(SITE.fullName) + ' logo">' +
            "<p>" + esc(SITE.tagline) + "</p>" +
          "</div>" +
          "<div><h4>Explore</h4><ul>" + footLinks + extra + "</ul></div>" +
          "<div><h4>Contact</h4><ul>" +
            '<li><a data-wa="Hello RoboJung, I would like to know more.">WhatsApp ' + esc(SITE.phone) + "</a></li>" +
            '<li><a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + "</a></li>" +
            "<li>" + esc(SITE.location) + "</li>" +
          "</ul></div>" +
        "</div>" +
        '<p class="copyright">&copy; ' + new Date().getFullYear() + " " + esc(SITE.fullName) + ". All rights reserved.</p>" +
      "</div></footer>";
  }

  // ---------- WhatsApp links: <a data-wa="message"> ----------
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-wa"));
    a.target = "_blank";
    a.rel = "noopener";
  });

  // ---------- contact text and links: data-site="phone|email|location|tagline" ----------
  document.querySelectorAll("[data-site]").forEach(function (el) {
    var value = SITE[el.getAttribute("data-site")];
    if (value) el.textContent = value;
  });
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var kind = a.getAttribute("data-link");
    if (kind === "email") a.href = "mailto:" + SITE.email;
    if (kind === "phone") a.href = "tel:+" + SITE.whatsapp;
    if (kind === "youtube") {
      if (SITE.youtube) { a.href = SITE.youtube; a.target = "_blank"; a.rel = "noopener"; }
      else a.hidden = true;
    }
  });

  // ---------- store ----------
  var grid = document.getElementById("product-grid");
  if (grid && typeof PRODUCTS !== "undefined") {
    var filterHost = document.getElementById("product-filters");
    var categories = ["All"];
    PRODUCTS.forEach(function (p) { if (categories.indexOf(p.category) === -1) categories.push(p.category); });

    function drawProducts(category) {
      grid.innerHTML = PRODUCTS
        .filter(function (p) { return category === "All" || p.category === category; })
        .map(function (p) {
          var price = p.price
            ? '<span class="price">&#8377;' + Number(p.price).toLocaleString("en-IN") + "</span>"
            : '<span class="price ask">Ask for price</span>';
          var stock = p.inStock === false ? '<span class="stock-out">Out of stock right now</span>' : "";
          var msg = p.inStock === false
            ? "Hello RoboJung, please let me know when " + p.name + " is available."
            : "Hello RoboJung, I am interested in: " + p.name + ". Please share price and availability.";
          return '<article class="card">' +
            '<div class="card-img"><img class="media" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy"></div>' +
            '<div class="card-body">' +
              '<span class="chip ' + "orange" + '">' + esc(p.category) + "</span>" +
              "<h3>" + esc(p.name) + "</h3>" +
              "<p>" + esc(p.desc) + "</p>" +
              price + stock +
              '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + waLink(msg) + '">' +
                (p.inStock === false ? "Notify me on WhatsApp" : "Enquire on WhatsApp") + "</a>" +
            "</div></article>";
        }).join("");
    }

    if (filterHost) {
      filterHost.innerHTML = categories.map(function (c, i) {
        return '<button type="button" class="filter-btn' + (i === 0 ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("");
      filterHost.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filterHost.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        drawProducts(btn.getAttribute("data-cat"));
      });
    }
    drawProducts("All");
  }

  // ---------- enquiry form: opens WhatsApp with the message ready to send ----------
  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = [
        "Hello RoboJung,",
        "Name: " + data.get("name"),
        "I am a: " + data.get("who"),
        "Interested in: " + data.get("interest")
      ];
      var note = String(data.get("message") || "").trim();
      if (note) lines.push("Message: " + note);
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
