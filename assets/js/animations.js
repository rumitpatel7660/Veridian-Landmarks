/**
 * Animations — Intersection Observer, Counters, Parallax, Testimonials
 */
(function () {
  "use strict";

  /* ---- Intersection Observer for scroll animations ---- */
  function initScrollAnimations() {
    const elements = document.querySelectorAll(".animate-on-scroll");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---- Animated Counters ---- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.counter, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current + suffix;

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  /* ---- Parallax Effect ---- */
  function initParallax() {
    const parallaxElements = document.querySelectorAll("[data-parallax]");
    if (!parallaxElements.length) return;

    let ticking = false;

    function updateParallax() {
      parallaxElements.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.3;
        const rect = el.getBoundingClientRect();
        const scrolled = rect.top;
        const offset = scrolled * speed;
        el.style.transform = `translateY(${offset}px)`;
      });
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ---- Testimonial Slider ---- */
  function initTestimonialSlider() {
    const slider = document.querySelector(".testimonial-slider");
    if (!slider) return;

    const track = slider.querySelector(".testimonial-track");
    const dots = slider.querySelectorAll(".testimonial-dot");
    const slides = track ? track.children.length : 0;
    if (!track || slides === 0) return;

    let current = 0;
    let autoplayInterval;

    function goTo(index) {
      current = index;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    }

    function next() {
      goTo((current + 1) % slides);
    }

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        goTo(i);
        resetAutoplay();
      });
    });

    function startAutoplay() {
      autoplayInterval = setInterval(next, 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayInterval);
      startAutoplay();
    }

    startAutoplay();

    /* Pause on hover */
    slider.addEventListener("mouseenter", () => clearInterval(autoplayInterval));
    slider.addEventListener("mouseleave", startAutoplay);
  }

  /* ---- Gallery Lightbox ---- */
  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    const lightboxImg = lightbox.querySelector(".lightbox-image");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");
    const galleryItems = document.querySelectorAll("[data-lightbox]");
    let images = [];
    let currentIndex = 0;

    galleryItems.forEach((item, index) => {
      images.push(item.dataset.lightbox || item.querySelector("img")?.src);
      item.addEventListener("click", () => openLightbox(index));
    });

    function openLightbox(index) {
      currentIndex = index;
      updateImage();
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }

    function updateImage() {
      if (lightboxImg) {
        lightboxImg.src = images[currentIndex];
        lightboxImg.alt = `Gallery image ${currentIndex + 1}`;
      }
    }

    function prev() {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateImage();
    }

    function next() {
      currentIndex = (currentIndex + 1) % images.length;
      updateImage();
    }

    closeBtn?.addEventListener("click", closeLightbox);
    prevBtn?.addEventListener("click", prev);
    nextBtn?.addEventListener("click", next);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    });
  }

  /* ---- Scroll Progress Bar ---- */
  function initScrollProgress() {
    const bar = document.querySelector(".scroll-progress");
    if (!bar) return;

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = `${progress}%`;
      },
      { passive: true }
    );
  }

  /* ---- Back to Top ---- */
  function initBackToTop() {
    const btn = document.querySelector(".back-to-top");
    if (!btn) return;

    window.addEventListener(
      "scroll",
      () => {
        btn.classList.toggle("visible", window.scrollY > 600);
      },
      { passive: true }
    );

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---- Initialize all animations ---- */
  document.addEventListener("DOMContentLoaded", () => {
    initScrollAnimations();
    initCounters();
    initParallax();
    initTestimonialSlider();
    initLightbox();
    initScrollProgress();
    initBackToTop();
  });

  /* Expose for dynamic content */
  window.initScrollAnimations = initScrollAnimations;
  window.initTestimonialSlider = initTestimonialSlider;
  window.initLightbox = initLightbox;
})();
