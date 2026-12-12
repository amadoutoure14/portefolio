/**
 * Scroll reveal animations — Amadou Touré Portfolio
 * Progressive enhancement with reduced-motion safeguard.
 */
(function () {
  "use strict";

  function initRevealAnimations() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    document.documentElement.classList.add("has-reveal-js");

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    // Reveal items already inside initial viewport immediately
    var vh = window.innerHeight || document.documentElement.clientHeight;
    items.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initRevealAnimations);
})();
