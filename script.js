/* ======================================================
   בנו · מסעדה וקייטרינג — interactions & motion
   Vanilla JS, no dependencies. Respects reduced motion.
   ====================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Year ---------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Header scroll state ---------------- */
  const header = document.getElementById("siteHeader");
  const progressBar = document.querySelector(".scroll-progress span");

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? (y / h) * 100 : 0;
      progressBar.style.width = pct + "%";
    }
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile drawer ---------------- */
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobileNav");

  const closeMenu = () => {
    if (!hamburger || !mobileNav) return;
    hamburger.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("is-open");
    mobileNav.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  };
  const openMenu = () => {
    if (!hamburger || !mobileNav) return;
    hamburger.setAttribute("aria-expanded", "true");
    mobileNav.classList.add("is-open");
    mobileNav.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
  };

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });
    mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------------- Reveal on scroll (IntersectionObserver) ---------------- */
  const reveals = document.querySelectorAll("[data-reveal], .hero-title .line");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("is-in"));
  }

  /* ---------------- Hero parallax (passive, throttled via rAF) ---------------- */
  const heroImg = document.querySelector(".hero-img");
  const heroStamp = document.querySelector(".hero-stamp");
  const parallaxItems = document.querySelectorAll("[data-parallax]");
  let scheduled = false;

  const updateParallax = () => {
    const y = window.scrollY;
    if (heroImg && y < window.innerHeight * 1.2) {
      heroImg.style.transform = `scale(1.05) translate3d(0, ${y * 0.18}px, 0)`;
    }
    if (heroStamp && y < window.innerHeight) {
      heroStamp.style.transform = `translate3d(0, ${y * -0.12}px, 0) rotate(${y * 0.05}deg)`;
    }
    parallaxItems.forEach(el => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = center - window.innerHeight / 2;
      const speed = parseFloat(el.dataset.parallax) || 0;
      el.style.transform = `translate3d(0, ${dist * speed}px, 0)`;
    });
    scheduled = false;
  };

  if (!prefersReducedMotion) {
    document.addEventListener("scroll", () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateParallax);
      }
    }, { passive: true });
    updateParallax();
  }

  /* ---------------- Counter animation ---------------- */
  const counters = document.querySelectorAll(".counter");

  const formatNumber = (n) => {
    if (n >= 10000) return Math.round(n).toLocaleString("he-IL");
    return Math.round(n).toString();
  };

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target) || 0;
    if (prefersReducedMotion) {
      el.textContent = formatNumber(target);
      return;
    }
    const start = performance.now();
    const dur = 1800;
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    const step = (now) => {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = formatNumber(target * ease(t));
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = formatNumber(target);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => counterObs.observe(c));
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------------- 3D tilt on cards (desktop only) ---------------- */
  const tiltCards = document.querySelectorAll("[data-tilt]");
  const isHoverDevice = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (isHoverDevice && !prefersReducedMotion) {
    tiltCards.forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (y - 0.5) * -8;
        const ry = (x - 0.5) * 10;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------------- Custom cursor blob (desktop only) ---------------- */
  const blob = document.querySelector(".cursor-blob");
  if (blob && isHoverDevice && !prefersReducedMotion) {
    let mx = 0, my = 0, bx = 0, by = 0;
    document.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });
    const tickBlob = () => {
      bx += (mx - bx) * 0.18;
      by += (my - by) * 0.18;
      blob.style.transform = `translate(${bx}px, ${by}px) translate(-50%, -50%)`;
      requestAnimationFrame(tickBlob);
    };
    tickBlob();

    const hoverables = document.querySelectorAll("a, button, [data-tilt], .dish, .quote, .g");
    hoverables.forEach(el => {
      el.addEventListener("mouseenter", () => blob.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => blob.classList.remove("is-hover"));
    });
  }

  /* ---------------- Form submission (graceful demo) ---------------- */
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#name")?.value.trim();
      const phone = form.querySelector("#phone")?.value.trim();
      const event = form.querySelector("#event")?.value;
      const guests = form.querySelector("#guests")?.value;
      const msg = form.querySelector("#msg")?.value;

      if (!name || !phone) {
        alert("נא למלא שם וטלפון.");
        return;
      }

      // Forward to WhatsApp as a graceful demo (works with no backend)
      const text = encodeURIComponent(
        `שלום בנו, שמי ${name}.\n` +
        `טלפון: ${phone}\n` +
        `סוג אירוע: ${event}\n` +
        (guests ? `סועדים: ${guests}\n` : "") +
        (msg ? `\nפרטים: ${msg}` : "")
      );
      window.open(`https://wa.me/972528528000?text=${text}`, "_blank", "noopener");
    });
  }

  /* ---------------- Smooth in-page scroll (anchor offset for sticky header) ---------------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const header = document.getElementById("siteHeader");
      const offset = (header?.offsetHeight || 72) + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  });

})();
