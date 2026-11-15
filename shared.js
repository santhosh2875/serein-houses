// Helpers used by both the home page (app.js) and the house page (house.js).
window.SereinShared = (() => {
  "use strict";

  const data = window.SEREIN;
  const IMAGE_TYPES = ["jpg", "png", "webp", "jpeg"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (id) => document.getElementById(id);
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  // A picture may be saved as .jpg, .png or .webp: try each and remember the result.
  const found = new Map();
  function find(name) {
    if (!found.has(name)) {
      found.set(name, new Promise((resolve) => {
        const attempt = (n) => {
          if (n >= IMAGE_TYPES.length) return resolve(null);
          const url = `assets/houses/${name}.${IMAGE_TYPES[n]}`;
          const img = new Image();
          img.onload = () => resolve(url);
          img.onerror = () => attempt(n + 1);
          img.src = url;
        };
        attempt(0);
      }));
    }
    return found.get(name);
  }

  // Show a picture as an element's background. Until the file exists, the
  // element shows which file it is waiting for.
  function picture(el, name) {
    el.classList.add("pic");
    return find(name).then((url) => {
      if (url) {
        el.style.backgroundImage = `url("${url}")`;
        el.classList.add("has-pic");
      } else {
        el.classList.add("is-empty");
        el.dataset.file = `${name}.jpg`;
      }
      return url;
    });
  }

  const brandTitle = data.brand[0] + data.brand.slice(1).toLowerCase();

  // Fill in the brand name and contact details that every page shares.
  function chrome(pageTitle) {
    $("brand").textContent = data.brand;
    $("footMark").textContent = data.brand;
    $("footEmail").textContent = data.email;
    $("footEmail").href = `mailto:${data.email}`;
    $("footPhone").textContent = data.phone;
    $("footPhone").href = `tel:${data.phone.replace(/[^+\d]/g, "")}`;
    document.title = pageTitle ? `${pageTitle} | ${brandTitle}` : `${brandTitle} | ${data.line}`;
  }

  // Fade blocks in once, as they scroll into view.
  function reveals() {
    const targets = [...document.querySelectorAll("[data-reveal]")];
    if ("IntersectionObserver" in window && !reducedMotion) {
      const seen = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          seen.unobserve(entry.target);
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
      targets.forEach((node) => seen.observe(node));
    } else {
      targets.forEach((node) => node.classList.add("is-in"));
    }
  }

  const facts = (house) => `${house.area}, ${house.beds} bedrooms`;

  return { data, brandTitle, $, clamp, smooth, make, find, picture, chrome, reveals, facts, reducedMotion };
})();
