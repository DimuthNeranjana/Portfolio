/* ==========================================================
   Dimuth Neranjana – Portfolio
   script.js  (plain JavaScript, no libraries)
   ========================================================== */

(function () {
  "use strict";

  /* ---------- Settings you can edit ---------- */
  // Replace with your real email address. The contact form opens the
  // visitor's email app addressed to this address.
  var CONTACT_EMAIL = "your.email@example.com";
  var TYPED_TEXT = "Cyber Security Undergraduate & Aspiring Security Professional.";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Header: background on scroll + back-to-top visibility ---------- */
  var header = document.getElementById("header");
  var toTop = document.getElementById("to-top");

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 20);
    toTop.classList.toggle("is-visible", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- 2. Mobile navigation (hamburger menu) ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));

  function setMenu(open) {
    navMenu.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  navToggle.addEventListener("click", function () {
    setMenu(!navMenu.classList.contains("is-open"));
  });
  // Close the menu after choosing a link, pressing Escape, or clicking outside
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });
  document.addEventListener("click", function (e) {
    if (!header.contains(e.target)) setMenu(false);
  });

  /* ---------- 3. Active navigation link detection ---------- */
  // Each section has data-nav="..." naming the nav link it belongs to.
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));

  function setActive(name) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute("href") === "#" + name;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function updateActive() {
    // The active section is the last one whose top has passed a line 35% down the screen
    var line = window.scrollY + window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.offsetTop <= line) current = section;
    });
    // At the very bottom of the page, always highlight the last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    setActive(current.dataset.nav);
  }
  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("resize", updateActive);
  updateActive();

  /* ---------- 4. Typing effect in the hero ---------- */
  var typed = document.getElementById("typed");
  if (reduceMotion) {
    typed.textContent = TYPED_TEXT;
  } else {
    var index = 0;
    (function type() {
      typed.textContent = TYPED_TEXT.slice(0, index);
      if (index < TYPED_TEXT.length) {
        index++;
        setTimeout(type, 45);
      }
    })();
  }

  /* ---------- 5. Scroll reveal with Intersection Observer ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target); // animate only once
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach(function (item) {
      // Stagger items that share the same parent (e.g. cards in a grid)
      var siblings = Array.prototype.filter.call(item.parentElement.children, function (el) {
        return el.classList.contains("reveal");
      });
      item.style.setProperty("--delay", Math.min(siblings.indexOf(item), 6) * 0.08 + "s");
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ---------- 6. Skill category filter ---------- */
  var filters = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var skills = Array.prototype.slice.call(document.querySelectorAll(".skill"));

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var category = button.dataset.filter;
      filters.forEach(function (b) {
        var active = b === button;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      skills.forEach(function (skill) {
        var show = category === "all" || skill.dataset.category === category;
        skill.classList.toggle("is-hidden", !show);
        skill.classList.remove("pop");
        if (show) {
          skill.classList.add("is-visible");
          void skill.offsetWidth;      // restart the pop animation
          skill.classList.add("pop");
        }
      });
    });
  });

  /* ---------- 7. Card glow that follows the pointer ---------- */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  });

  /* ---------- 8. Contact form validation ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // One rule per field: returns an error message, or "" when the value is fine
  var rules = {
    name: function (v) {
      if (!v) return "Please enter your name.";
      if (v.length < 2) return "Name must be at least 2 characters.";
      return "";
    },
    email: function (v) {
      if (!v) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(v)) return "Please enter a valid email address.";
      return "";
    },
    subject: function (v) {
      if (!v) return "Please enter a subject.";
      if (v.length < 3) return "Subject must be at least 3 characters.";
      return "";
    },
    message: function (v) {
      if (!v) return "Please write a message.";
      if (v.length < 10) return "Message must be at least 10 characters.";
      return "";
    }
  };

  function validateField(input) {
    var message = rules[input.name](input.value.trim());
    var field = input.closest(".field");
    field.classList.toggle("has-error", Boolean(message));
    field.querySelector(".field__error").textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  }

  var inputs = Object.keys(rules).map(function (name) { return form.elements[name]; });

  inputs.forEach(function (input) {
    input.addEventListener("blur", function () { validateField(input); });
    input.addEventListener("input", function () {
      // Clear an error as soon as the visitor fixes it
      if (input.closest(".field").classList.contains("has-error")) validateField(input);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "form__status";
    status.textContent = "";

    var firstInvalid = null;
    inputs.forEach(function (input) {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      status.classList.add("is-error");
      status.textContent = "Please fix the highlighted fields.";
      firstInvalid.focus();
      return;
    }

    // No backend or email service is connected, so nothing is sent from this page.
    // Instead, the visitor's own email app is opened with the message filled in.
    var body = form.elements.message.value.trim() +
      "\n\n— " + form.elements.name.value.trim() +
      " (" + form.elements.email.value.trim() + ")";
    var mailto = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(form.elements.subject.value.trim()) +
      "&body=" + encodeURIComponent(body);

    status.classList.add("is-info");
    status.textContent = "Your message has not been sent yet. Your email app should now open with it filled in — press send there to deliver it.";
    window.location.href = mailto;
  });

  /* ---------- 9. Dynamic copyright year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- 10. Animated particle background (canvas) ---------- */
  var canvas = document.getElementById("bg-canvas");
  var ctx = canvas.getContext && canvas.getContext("2d");

  if (ctx) {
    var particles = [];
    var width = 0, height = 0, frame = null;
    var LINK_DISTANCE = 130;

    function resize() {
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Number of particles scales with the screen size (kept small for speed)
      var count = Math.min(80, Math.round((width * height) / 18000));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.6,
          cyan: Math.random() < 0.35
        });
      }
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];

        // Lines between nearby particles
        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = "rgba(0,191,255," + (0.16 * (1 - dist / LINK_DISTANCE)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.cyan ? "rgba(0,245,212,0.75)" : "rgba(0,191,255,0.75)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function step() {
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        // Wrap around the screen edges
        if (p.x < -10) p.x = width + 10; else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10; else if (p.y > height + 10) p.y = -10;
      }
      draw();
      frame = requestAnimationFrame(step);
    }

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });

    // Pause the animation while the tab is hidden to save battery
    document.addEventListener("visibilitychange", function () {
      if (reduceMotion) return;
      if (document.hidden) { cancelAnimationFrame(frame); frame = null; }
      else if (!frame) { frame = requestAnimationFrame(step); }
    });

    resize();
    if (!reduceMotion) frame = requestAnimationFrame(step);
  }
})();
