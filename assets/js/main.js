/* ==========================================================================
   HELICUS — Shared interactions (vanilla JS, no dependencies)
   Every feature is opt-in via data attributes and fails silently when the
   markup is absent, so this single file serves every page.
   ========================================================================== */
(function () {
  "use strict";

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  doc.classList.add("js");

  /* ---------------------------------------------------------------------
     1. Header: transparent over heroes, solid on scroll, hides on scroll down
     --------------------------------------------------------------------- */
  var header = document.querySelector(".site-header");

  // Pages without data attributes (e.g. the WordPress template) detect their
  // opening section: a full-bleed hero gets a transparent header, a dark page
  // header gets a dark solid header.
  if (!document.body.hasAttribute("data-hero")) {
    var opener = document.querySelector("main .hero, main .media-hero, main .page-hero, main .nf");
    if (opener && opener.getBoundingClientRect().top + window.scrollY < 120) {
      var isDark = opener.classList.contains("on-dark");
      if (isDark || !opener.classList.contains("page-hero")) document.body.setAttribute("data-hero", "");
      if (isDark) document.body.setAttribute("data-dark-nav", "");
    }
  }
  var hasHero = document.body.hasAttribute("data-hero");
  var darkPage = document.body.hasAttribute("data-dark-nav");

  // Mark the current page in the navigation when the markup doesn't (WordPress).
  if (!document.querySelector('.site-header [aria-current="page"]')) {
    var here = window.location.pathname.replace(/index\.html$/, "").replace(/\/$/, "") || "/";
    Array.prototype.forEach.call(document.querySelectorAll(".site-header a[href], .mobile-menu a[href]"), function (a) {
      var path = new URL(a.getAttribute("href"), window.location.href).pathname.replace(/index\.html$/, "").replace(/\/$/, "") || "/";
      if (path === here && !a.closest(".brand")) a.setAttribute("aria-current", "page");
    });
  }
  var lastY = window.scrollY;
  var ticking = false;

  function updateHeader() {
    var y = window.scrollY;
    if (!header) return;
    var threshold = hasHero ? 40 : 8;
    var solid = y > threshold || !hasHero;
    header.classList.toggle("is-solid", solid && y > 8);
    header.classList.toggle("is-transparent", hasHero && y <= threshold);
    header.classList.toggle("dark-solid", darkPage);
    var menuOpen = document.body.classList.contains("menu-open");
    var dropdownOpen = !!document.querySelector(".nav-item.is-open");
    header.classList.toggle("is-hidden", !menuOpen && !dropdownOpen && y > 480 && y > lastY + 4);
    if (Math.abs(y - lastY) > 4) lastY = y;
  }

  /* ---------------------------------------------------------------------
     2. Parallax — subtle translate on [data-parallax] (hero images only)
     --------------------------------------------------------------------- */
  var parallaxEls = reduceMotion ? [] : Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));

  function updateParallax() {
    var vh = window.innerHeight;
    for (var i = 0; i < parallaxEls.length; i++) {
      var el = parallaxEls[i];
      var rect = el.parentElement.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > vh) continue;
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.15;
      var offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
      el.style.transform = "translate3d(0," + offset.toFixed(1) + "px,0)";
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateHeader();
      updateParallax();
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateHeader();
  updateParallax();

  /* ---------------------------------------------------------------------
     3. Desktop dropdown (Solutions) — hover, click and keyboard friendly
     --------------------------------------------------------------------- */
  var subItems = document.querySelectorAll(".nav-item.has-sub");
  Array.prototype.forEach.call(subItems, function (item) {
    var trigger = item.querySelector(".nav-link");
    var closeTimer;
    function open() { clearTimeout(closeTimer); item.classList.add("is-open"); trigger.setAttribute("aria-expanded", "true"); }
    function close() { item.classList.remove("is-open"); trigger.setAttribute("aria-expanded", "false"); }
    item.addEventListener("mouseenter", open);
    item.addEventListener("mouseleave", function () { closeTimer = setTimeout(close, 120); });
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      item.classList.contains("is-open") ? close() : open();
    });
    item.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { close(); trigger.focus(); }
    });
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget)) close();
    });
    document.addEventListener("click", function (e) { if (!item.contains(e.target)) close(); });
  });

  /* ---------------------------------------------------------------------
     4. Mobile menu — full-screen overlay with focus containment
     --------------------------------------------------------------------- */
  var toggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    if (open) {
      mobileMenu.removeAttribute("inert");
      var first = mobileMenu.querySelector("a");
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 300);
    } else {
      mobileMenu.setAttribute("inert", "");
    }
    updateHeader();
  }
  if (toggle && mobileMenu) {
    mobileMenu.setAttribute("inert", "");
    toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
    });
    mobileMenu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    window.matchMedia("(min-width: 1025px)").addEventListener("change", function (mq) { if (mq.matches) setMenu(false); });
  }

  /* ---------------------------------------------------------------------
     5. Reveal on scroll — IntersectionObserver, runs once per element
     --------------------------------------------------------------------- */
  // Split headings marked [data-lines] into masked lines (on <br> boundaries).
  Array.prototype.forEach.call(document.querySelectorAll("[data-lines]"), function (el) {
    var parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map(function (p, i) {
      return '<span class="line"><span style="--i:' + i + '">' + p.trim() + "</span></span>";
    }).join("");
    el.classList.add("lines");
  });

  var revealEls = document.querySelectorAll("[data-reveal], .lines, .flow, .race");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    Array.prototype.forEach.call(revealEls, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add("is-in"); });
  }

  /* ---------------------------------------------------------------------
     6. Images — graceful fallback to the original helicus.com source
        if a local optimised copy is missing (data-fallback attribute).
     --------------------------------------------------------------------- */
  function useFallback(img) {
    var src = img.getAttribute("data-fallback");
    if (src && img.src !== src) { img.removeAttribute("srcset"); img.src = src; }
  }
  Array.prototype.forEach.call(document.querySelectorAll("img[data-fallback]"), function (img) {
    if (img.complete && img.naturalWidth === 0) useFallback(img);
    img.addEventListener("error", function () { useFallback(img); }, { once: true });
  });

  /* ---------------------------------------------------------------------
     7. Horizontal timeline controls
     --------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-scroller]"), function (wrap) {
    var track = wrap.querySelector(".timeline");
    var prev = wrap.querySelector("[data-prev]");
    var next = wrap.querySelector("[data-next]");
    if (!track) return;
    function step(dir) {
      var item = track.querySelector("li");
      var w = item ? item.getBoundingClientRect().width : 300;
      track.scrollBy({ left: dir * w, behavior: reduceMotion ? "auto" : "smooth" });
    }
    if (prev) prev.addEventListener("click", function () { step(-1); });
    if (next) next.addEventListener("click", function () { step(1); });
  });

  /* ---------------------------------------------------------------------
     8. News — filter by year
     --------------------------------------------------------------------- */
  var filterBar = document.querySelector("[data-news-filter]");
  if (filterBar) {
    var cards = document.querySelectorAll("[data-year]");
    var counter = document.querySelector("[data-news-count]");
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var year = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(filterBar.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var shown = 0;
      Array.prototype.forEach.call(cards, function (c) {
        var match = year === "all" || c.getAttribute("data-year") === year;
        c.hidden = !match;
        if (match) shown++;
      });
      if (counter) counter.textContent = shown + (shown === 1 ? " story" : " stories");
    });
  }

  /* ---------------------------------------------------------------------
     9. FAQ — live search + active section in side nav
     --------------------------------------------------------------------- */
  var faqInput = document.querySelector("[data-faq-search]");
  if (faqInput) {
    var items = document.querySelectorAll(".acc details");
    var groups = document.querySelectorAll(".faq-group");
    var empty = document.querySelector(".faq-empty");
    faqInput.addEventListener("input", function () {
      var q = faqInput.value.trim().toLowerCase();
      var any = false;
      Array.prototype.forEach.call(items, function (d) {
        var hit = !q || d.textContent.toLowerCase().indexOf(q) > -1;
        d.hidden = !hit;
        if (q && hit) d.open = true;
        if (!q) d.open = false;
        if (hit) any = true;
      });
      Array.prototype.forEach.call(groups, function (g) {
        g.hidden = !g.querySelector("details:not([hidden])");
      });
      if (empty) empty.hidden = any;
    });
  }
  var sideLinks = document.querySelectorAll("[data-spy] a");
  if (sideLinks.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Array.prototype.forEach.call(sideLinks, function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Array.prototype.forEach.call(sideLinks, function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) spy.observe(target);
    });
  }

  /* ---------------------------------------------------------------------
     10. Team bios — native <dialog>
     --------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-bio]"), function (btn) {
    var dlg = document.getElementById(btn.getAttribute("data-bio"));
    if (!dlg || typeof dlg.showModal !== "function") return;
    btn.addEventListener("click", function () { dlg.showModal(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("dialog.bio"), function (dlg) {
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
    });
  });

  /* ---------------------------------------------------------------------
     11. Contact form — composes an email in the visitor's mail client
         (static hosting: no server-side form handling)
     --------------------------------------------------------------------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var topic = data.get("topic") || "General enquiry";
      var subject = "Website enquiry — " + topic;
      var body = [
        "Name: " + (data.get("name") || ""),
        "Organisation: " + (data.get("company") || ""),
        "Email: " + (data.get("email") || ""),
        "Phone: " + (data.get("phone") || ""),
        "Topic: " + topic,
        "",
        data.get("message") || ""
      ].join("\n");
      var status = form.querySelector(".form-status");
      if (status) status.textContent = "Opening your email app…";
      window.location.href = "mailto:info@helicus.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------------------------------------------------------------------
     12. Small details
     --------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year-now]"), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Article pages: copy the page link.
  Array.prototype.forEach.call(document.querySelectorAll("[data-copy-link]"), function (btn) {
    btn.addEventListener("click", function () {
      var note = btn.querySelector(".art-copied");
      var done = function () { if (note) { note.textContent = "Link copied"; setTimeout(function () { note.textContent = ""; }, 2000); } };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(location.href).then(done, function () {});
      }
    });
  });

  // Restore state when returning via the back/forward cache.
  window.addEventListener("pageshow", function (e) {
    if (e.persisted && document.body.classList.contains("menu-open") && toggle) setMenu(false);
  });
})();
