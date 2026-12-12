/**
 * Navigation logic — Amadou Touré Portfolio
 * Responsive mobile drawer and accessible scroll-spy indicator.
 */
(function () {
  "use strict";

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      drawer.hidden = !open;
    }

    toggle.addEventListener("click", function () {
      var isExpanded = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isExpanded);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  function initScrollSpy() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    var linkMap = {};
    var sections = [];

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href && href.charAt(0) === "#") {
        var target = document.querySelector(href);
        if (target) {
          linkMap[target.id] = link;
          sections.push(target);
        }
      }
    });

    if (!sections.length) return;

    function setActive(id) {
      navLinks.forEach(function (link) {
        link.classList.remove("is-active");
      });
      if (id && linkMap[id]) {
        linkMap[id].classList.add("is-active");
      }
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initScrollSpy();
  });
})();
