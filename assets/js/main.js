/**
 * Main Application Logic — Navigation, Forms, Modals, Dynamic Content
 */
(function () {
  "use strict";

  /* ---- Navigation Scroll Behavior ---- */
  window.initNavigation = function () {
    const navbar = document.querySelector(".navbar");
    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (navbar) {
      window.addEventListener(
        "scroll",
        () => {
          navbar.classList.toggle("scrolled", window.scrollY > 80);
        },
        { passive: true }
      );
    }

    if (hamburger && mobileMenu) {
      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        mobileMenu.classList.toggle("open");
        document.body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
      });

      mobileMenu.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          hamburger.classList.remove("active");
          mobileMenu.classList.remove("open");
          document.body.style.overflow = "";
        });
      });
    }
  };

  /* ---- Inquiry Modal ---- */
  function initInquiryModal() {
    const modal = document.getElementById("inquiry-modal");
    const openBtns = document.querySelectorAll("[data-open-inquiry]");
    const closeBtn = modal?.querySelector(".modal-close");

    if (!modal) return;

    openBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        modal.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    closeBtn?.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });

    function closeModal() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  /* ---- Form Validation ---- */
  function initFormValidation() {
    const forms = document.querySelectorAll("[data-validate]");

    forms.forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        form.querySelectorAll("[required]").forEach((field) => {
          const errorEl = field.parentElement.querySelector(".form-error");
          if (!field.value.trim()) {
            isValid = false;
            field.classList.add("error");
            if (errorEl) errorEl.classList.add("visible");
          } else {
            field.classList.remove("error");
            if (errorEl) errorEl.classList.remove("visible");
          }
        });

        /* Email validation */
        const emailField = form.querySelector('[type="email"]');
        if (emailField && emailField.value.trim()) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(emailField.value)) {
            isValid = false;
            emailField.classList.add("error");
            const errorEl = emailField.parentElement.querySelector(".form-error");
            if (errorEl) {
              errorEl.textContent = "Please enter a valid email address";
              errorEl.classList.add("visible");
            }
          }
        }

        /* Phone validation */
        const phoneField = form.querySelector('[type="tel"]');
        if (phoneField && phoneField.value.trim()) {
          const phoneRegex = /^[\d\s+\-()]{10,}$/;
          if (!phoneRegex.test(phoneField.value)) {
            isValid = false;
            phoneField.classList.add("error");
            const errorEl = phoneField.parentElement.querySelector(".form-error");
            if (errorEl) {
              errorEl.textContent = "Please enter a valid phone number";
              errorEl.classList.add("visible");
            }
          }
        }

        if (isValid) {
          showFormSuccess(form);
        }
      });

      /* Clear errors on input */
      form.querySelectorAll("input, select, textarea").forEach((field) => {
        field.addEventListener("input", () => {
          field.classList.remove("error");
          const errorEl = field.parentElement.querySelector(".form-error");
          if (errorEl) errorEl.classList.remove("visible");
        });
      });
    });
  }

  function showFormSuccess(form) {
    const successMsg = document.createElement("div");
    successMsg.className = "text-center py-8 animate-on-scroll visible";
    successMsg.innerHTML = `
      <svg class="w-16 h-16 mx-auto mb-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
      <h3 class="heading-sm mb-2">Thank You</h3>
      <p class="body-lg">Your inquiry has been received. Our concierge team will contact you within 24 hours.</p>
    `;
    form.innerHTML = "";
    form.appendChild(successMsg);
  }

  /* ---- Newsletter Form ---- */
  function initNewsletter() {
    const form = document.querySelector("[data-newsletter]");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      if (input && input.value.trim()) {
        form.innerHTML = `<p class="text-sm text-gold">Thank you for subscribing!</p>`;
      }
    });
  }

  /* ---- Render Homepage Dynamic Content ---- */
  function renderHomepageContent() {
    if (typeof SITE_CONFIG === "undefined") return;
    const cfg = SITE_CONFIG;

    /* Hero */
    renderHero(cfg.hero);

    /* Stats */
    renderStats(cfg.stats);

    /* Featured Projects */
    renderFeaturedProjects(cfg.featuredProjects);

    /* Architectural Story */
    renderArchitecturalStory(cfg.architecturalStory);

    /* Why Invest */
    renderWhyInvest(cfg.whyInvest);

    /* Gallery */
    renderGallery(cfg.gallery);

    /* Testimonials */
    renderTestimonials(cfg.testimonials);
  }

  function renderHero(hero) {
    const titleEl = document.querySelector("[data-hero-title]");
    const subtitleEl = document.querySelector("[data-hero-subtitle]");
    const bgEl = document.querySelector("[data-hero-bg]");
    const ctaPrimary = document.querySelector("[data-hero-cta-primary]");
    const ctaSecondary = document.querySelector("[data-hero-cta-secondary]");

    if (titleEl) titleEl.textContent = hero.title;
    if (subtitleEl) subtitleEl.textContent = hero.subtitle;

    if (bgEl) {
      if (hero.video) {
        bgEl.innerHTML = `<video autoplay muted loop playsinline poster="${hero.image}"><source src="${hero.video}" type="video/mp4"></video>`;
      } else {
        bgEl.innerHTML = `<img src="${hero.image}" alt="Luxury property hero" loading="eager" fetchpriority="high">`;
      }
    }

    if (ctaPrimary) {
      ctaPrimary.textContent = hero.ctaPrimary.text;
      ctaPrimary.href = hero.ctaPrimary.href;
    }
    if (ctaSecondary) {
      ctaSecondary.textContent = hero.ctaSecondary.text;
      ctaSecondary.href = hero.ctaSecondary.href;
    }
  }

  function renderStats(stats) {
    const container = document.querySelector("[data-stats-container]");
    if (!container) return;

    container.innerHTML = stats
      .map(
        (stat, i) => `
      <div class="stat-card animate-on-scroll fade-up delay-${(i + 1) * 100}">
        <div class="stat-number" data-counter="${stat.value}" data-suffix="${stat.suffix}">0${stat.suffix}</div>
        <div class="stat-label">${stat.label}</div>
      </div>
    `
      )
      .join("");
  }

  function renderFeaturedProjects(projects) {
    const container = document.querySelector("[data-projects-container]");
    if (!container) return;

    container.innerHTML = projects
      .map(
        (project, i) => `
      <article class="project-card animate-on-scroll fade-up delay-${(i % 4) * 100}">
        <a href="project-details.html?id=${project.id}" class="block">
          <div class="project-card-image">
            <img src="${project.image}" alt="${project.name}" loading="lazy">
            <div class="project-card-overlay"></div>
          </div>
          <div class="project-card-accent"></div>
          <div class="project-card-content">
            <p class="project-meta mb-2">${project.type} · ${project.location}</p>
            <h3 class="heading-sm mb-3">${project.name}</h3>
            <div class="flex justify-between items-center text-sm">
              <span class="text-white/50">${project.area}</span>
              <span class="text-gold font-accent text-xs tracking-wider uppercase">${project.price}</span>
            </div>
          </div>
        </a>
      </article>
    `
      )
      .join("");
  }

  function renderArchitecturalStory(stories) {
    const container = document.querySelector("[data-story-container]");
    if (!container) return;

    container.innerHTML = stories
      .map(
        (story, i) => `
      <div class="story-section${i % 2 !== 0 ? " reverse" : ""} mb-20 last:mb-0">
        <div class="story-image animate-on-scroll ${i % 2 === 0 ? "fade-left" : "fade-right"}">
          <img src="${story.image}" alt="${story.title}" loading="lazy">
        </div>
        <div class="story-content animate-on-scroll ${i % 2 === 0 ? "fade-right" : "fade-left"}">
          <p class="label-gold mb-3">${story.title}</p>
          <h3 class="heading-md mb-4">${story.subtitle}</h3>
          <p class="body-lg mb-6">${story.description}</p>
          <div class="glass-card p-6 inline-block">
            <p class="text-sm text-white/50 italic font-heading-alt">"${story.subtitle}"</p>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderWhyInvest(items) {
    const container = document.querySelector("[data-invest-container]");
    if (!container) return;

    const icons = {
      location: `<svg class="invest-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
      design: `<svg class="invest-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
      trust: `<svg class="invest-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
      value: `<svg class="invest-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`,
    };

    container.innerHTML = items
      .map(
        (item, i) => `
      <div class="invest-card animate-on-scroll fade-up delay-${(i + 1) * 100}">
        ${icons[item.icon] || icons.trust}
        <h3 class="heading-sm mb-3">${item.title}</h3>
        <p class="body-lg text-sm">${item.description}</p>
      </div>
    `
      )
      .join("");
  }

  function renderGallery(items) {
    const container = document.querySelector("[data-gallery-container]");
    if (!container) return;

    container.innerHTML = items
      .map(
        (item) => `
      <div class="gallery-item animate-on-scroll zoom-in" data-lightbox="${item.src}">
        <img src="${item.src}" alt="${item.alt}" loading="lazy" ${item.tall ? 'style="min-height:350px;object-fit:cover"' : ""}>
        <div class="gallery-item-overlay">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderTestimonials(testimonials) {
    const track = document.querySelector("[data-testimonial-track]");
    const dotsContainer = document.querySelector("[data-testimonial-dots]");
    if (!track) return;

    track.innerHTML = testimonials
      .map(
        (t) => `
      <div class="testimonial-slide">
        <div class="testimonial-card glass-card-dark">
          <img class="testimonial-photo" src="${t.photo}" alt="${t.name}" loading="lazy">
          <div class="testimonial-stars">
            ${Array(t.rating).fill('<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>').join("")}
          </div>
          <p class="body-lg mb-6 italic font-heading-alt text-lg">"${t.review}"</p>
          <h4 class="font-accent text-sm tracking-wider uppercase">${t.name}</h4>
          <p class="text-xs text-white/40 mt-1">${t.role}</p>
        </div>
      </div>
    `
      )
      .join("");

    if (dotsContainer) {
      dotsContainer.innerHTML = testimonials
        .map((_, i) => `<button class="testimonial-dot${i === 0 ? " active" : ""}" aria-label="Go to testimonial ${i + 1}"></button>`)
        .join("");
    }
  }

  /* ---- Render About Page ---- */
  function renderAboutPage() {
    if (typeof SITE_CONFIG === "undefined") return;
    const about = SITE_CONFIG.about;
    if (!about) return;

    setText("[data-about-headline]", about.headline);
    setText("[data-about-intro]", about.intro);
    setText("[data-about-mission]", about.mission);
    setText("[data-about-vision]", about.vision);

    const teamImg = document.querySelector("[data-about-team-image]");
    if (teamImg) teamImg.src = about.teamImage;

    const valuesContainer = document.querySelector("[data-about-values]");
    if (valuesContainer && about.values) {
      valuesContainer.innerHTML = about.values
        .map(
          (v, i) => `
        <div class="invest-card animate-on-scroll fade-up delay-${(i + 1) * 100}">
          <h3 class="heading-sm mb-3 text-gold">${v.title}</h3>
          <p class="body-lg text-sm">${v.description}</p>
        </div>
      `
        )
        .join("");
    }

    const statsContainer = document.querySelector("[data-about-stats]");
    if (statsContainer) {
      statsContainer.innerHTML = SITE_CONFIG.stats
        .map(
          (stat, i) => `
        <div class="stat-card animate-on-scroll fade-up delay-${(i + 1) * 100}">
          <div class="stat-number" data-counter="${stat.value}" data-suffix="${stat.suffix}">0${stat.suffix}</div>
          <div class="stat-label">${stat.label}</div>
        </div>
      `
        )
        .join("");
    }
  }

  /* ---- Render Projects Page ---- */
  function renderProjectsPage() {
    if (typeof SITE_CONFIG === "undefined") return;
    const container = document.querySelector("[data-all-projects]");
    if (!container) return;

    container.innerHTML = SITE_CONFIG.featuredProjects
      .map(
        (project, i) => `
      <article class="project-card animate-on-scroll fade-up delay-${(i % 4) * 100}">
        <a href="project-details.html?id=${project.id}" class="block">
          <div class="project-card-image">
            <img src="${project.image}" alt="${project.name}" loading="lazy">
            <div class="project-card-overlay"></div>
          </div>
          <div class="project-card-accent"></div>
          <div class="project-card-content">
            <p class="project-meta mb-2">${project.type} · ${project.location}</p>
            <h3 class="heading-sm mb-3">${project.name}</h3>
            <div class="flex justify-between items-center text-sm mb-4">
              <span class="text-white/50">${project.area}</span>
              <span class="text-gold font-accent text-xs tracking-wider uppercase">${project.price}</span>
            </div>
            <span class="btn btn-outline-gold btn-sm">View Details</span>
          </div>
        </a>
      </article>
    `
      )
      .join("");
  }

  /* ---- Render Project Details Page ---- */
  function renderProjectDetails() {
    if (typeof SITE_CONFIG === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const project = SITE_CONFIG.projectDetails[id];

    if (!project) {
      const container = document.querySelector("[data-project-detail]");
      if (container) {
        container.innerHTML = `<div class="text-center py-20"><h2 class="heading-md mb-4">Project Not Found</h2><a href="projects.html" class="btn btn-primary">View All Projects</a></div>`;
      }
      return;
    }

    setText("[data-project-name]", project.name);
    setText("[data-project-location]", project.location);
    setText("[data-project-type]", project.type);
    setText("[data-project-status]", project.status);
    setText("[data-project-possession]", project.possession);
    setText("[data-project-area]", project.area);
    setText("[data-project-price]", project.price);
    setText("[data-project-beds]", project.beds);
    setText("[data-project-floors]", project.floors);
    setText("[data-project-units]", project.units);
    setText("[data-project-description]", project.description);

    const heroImg = document.querySelector("[data-project-hero]");
    if (heroImg) heroImg.src = project.heroImage;

    document.title = `${project.name} | ${SITE_CONFIG.company.name}`;

    /* Gallery */
    const galleryContainer = document.querySelector("[data-project-gallery]");
    if (galleryContainer && project.gallery) {
      galleryContainer.innerHTML = project.gallery
        .map(
          (src, i) => `
        <div class="gallery-item animate-on-scroll zoom-in" data-lightbox="${src}">
          <img src="${src}" alt="${project.name} gallery ${i + 1}" loading="lazy">
          <div class="gallery-item-overlay">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
        </div>
      `
        )
        .join("");
    }

    /* Amenities */
    const amenitiesContainer = document.querySelector("[data-project-amenities]");
    if (amenitiesContainer && project.amenities) {
      amenitiesContainer.innerHTML = project.amenities
        .map(
          (a) => `
        <div class="amenity-item">
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          <span>${a}</span>
        </div>
      `
        )
        .join("");
    }

    /* Highlights */
    const highlightsContainer = document.querySelector("[data-project-highlights]");
    if (highlightsContainer && project.highlights) {
      highlightsContainer.innerHTML = project.highlights
        .map(
          (h) => `
        <li class="flex items-start gap-3 mb-4">
          <svg class="w-5 h-5 text-gold flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          <span class="body-lg text-sm">${h}</span>
        </li>
      `
        )
        .join("");
    }
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = text;
    });
  }

  /* ---- Structured Data ---- */
  function injectStructuredData() {
    if (typeof SITE_CONFIG === "undefined") return;
    const cfg = SITE_CONFIG;

    const schema = {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: cfg.company.name,
      description: cfg.company.description,
      url: cfg.seo.url,
      telephone: cfg.contact.phone,
      email: cfg.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: cfg.contact.address,
        addressCountry: "IN",
      },
      sameAs: Object.values(cfg.social),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  /* ---- Initialize ---- */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initInquiryModal();
    initFormValidation();
    initNewsletter();
    injectStructuredData();

    const page = document.body.dataset.page;
    switch (page) {
      case "home":
        renderHomepageContent();
        break;
      case "about":
        renderAboutPage();
        break;
      case "projects":
        renderProjectsPage();
        break;
      case "project-details":
        renderProjectDetails();
        break;
    }

    /* Re-init animations after dynamic content */
    setTimeout(() => {
      if (typeof initScrollAnimations === "function") initScrollAnimations();
      if (typeof initCounters === "function") {
        document.querySelectorAll("[data-counter]").forEach((el) => {
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  const target = parseInt(entry.target.dataset.counter, 10);
                  const suffix = entry.target.dataset.suffix || "";
                  animateCounterValue(entry.target, target, suffix);
                  observer.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.5 }
          );
          observer.observe(el);
        });
      }
      if (typeof initLightbox === "function") initLightbox();
      if (typeof initTestimonialSlider === "function") initTestimonialSlider();
    }, 100);
  });

  function animateCounterValue(el, target, suffix) {
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
})();
