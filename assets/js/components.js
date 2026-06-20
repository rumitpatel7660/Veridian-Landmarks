/**
 * Component Loader — Fetches and injects reusable navbar & footer
 */
(function () {
  "use strict";

  async function loadComponent(selector, url) {
    const container = document.querySelector(selector);
    if (!container) return;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Failed to load ${url}`);
      const html = await response.text();
      container.innerHTML = html;

      /* Re-init navigation after injection */
      if (typeof initNavigation === "function") initNavigation();
    } catch (err) {
      console.warn("Component load error:", err.message);
    }
  }

  document.addEventListener("DOMContentLoaded", async () => {
    const basePath = getBasePath();
    await Promise.all([
      loadComponent("#navbar-container", `${basePath}components/navbar.html`),
      loadComponent("#footer-container", `${basePath}components/footer.html`),
    ]);
    if (typeof populateNavFromConfig === "function") populateNavFromConfig();
  });

  /** Determine relative base path for nested pages */
  function getBasePath() {
    const path = window.location.pathname;
    const depth = (path.match(/\//g) || []).length - 1;
    if (path.endsWith("/") || !path.includes(".")) return "";
    return path.includes("/") && path.lastIndexOf("/") > 0 ? "../".repeat(1) : "";
  }

  window.getBasePath = getBasePath;
})();

/**
 * Populate navigation and footer from SITE_CONFIG
 */
function populateNavFromConfig() {
  if (typeof SITE_CONFIG === "undefined") return;

  const cfg = SITE_CONFIG;
  const base = typeof getBasePath === "function" ? getBasePath() : "";

  /* Logo */
  document.querySelectorAll("[data-config='logo-text']").forEach((el) => {
    el.textContent = cfg.company.logoText;
  });
  document.querySelectorAll("[data-config='logo-subtext']").forEach((el) => {
    el.textContent = cfg.company.logoSubtext;
  });

  /* Phone & WhatsApp links */
  document.querySelectorAll("[data-config='phone']").forEach((el) => {
    el.href = `tel:${cfg.contact.phone.replace(/\s/g, "")}`;
    if (el.tagName === "A" && el.hasAttribute("data-show-text")) {
      el.textContent = cfg.contact.phoneDisplay;
    }
  });

  document.querySelectorAll("[data-config='whatsapp']").forEach((el) => {
    el.href = `https://wa.me/${cfg.contact.whatsapp}?text=Hello%20${encodeURIComponent(cfg.company.name)}%2C%20I%20would%20like%20to%20inquire%20about%20your%20properties.`;
  });

  /* Nav links */
  const navContainers = document.querySelectorAll("[data-nav-links]");
  navContainers.forEach((container) => {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    container.innerHTML = cfg.navLinks
      .map((link) => {
        const href = link.href.startsWith("http") ? link.href : base + link.href;
        const linkPage = link.href.split("#")[0];
        const isActive =
          currentPage === linkPage ||
          (linkPage === "index.html" && (currentPage === "" || currentPage === "index.html")) ||
          (linkPage === "projects.html" && currentPage === "project-details.html" && link.href.includes("#"));
        return `<a href="${href}" class="nav-link${isActive ? " active" : ""}">${link.text}</a>`;
      })
      .join("");
  });

  /* Footer content */
  document.querySelectorAll("[data-config='company-name']").forEach((el) => {
    el.textContent = cfg.company.name;
  });

  document.querySelectorAll("[data-config='company-desc']").forEach((el) => {
    el.textContent = cfg.company.description;
  });

  document.querySelectorAll("[data-config='email']").forEach((el) => {
    el.href = `mailto:${cfg.contact.email}`;
    if (el.hasAttribute("data-show-text")) el.textContent = cfg.contact.email;
  });

  document.querySelectorAll("[data-config='address']").forEach((el) => {
    el.textContent = cfg.contact.address;
  });

  /* Footer project links */
  const projectContainers = document.querySelectorAll("[data-footer-projects]");
  projectContainers.forEach((container) => {
    container.innerHTML = cfg.footerProjects
      .map((p) => `<a href="${base}${p.href}" class="footer-link">${p.name}</a>`)
      .join("");
  });

  /* Footer services */
  const serviceContainers = document.querySelectorAll("[data-footer-services]");
  serviceContainers.forEach((container) => {
    container.innerHTML = cfg.services
      .map((s) => `<span class="footer-link">${s}</span>`)
      .join("");
  });

  /* Social links */
  const socialContainers = document.querySelectorAll("[data-social-links]");
  socialContainers.forEach((container) => {
    container.innerHTML = Object.entries(cfg.social)
      .map(
        ([platform, url]) =>
          `<a href="${url}" target="_blank" rel="noopener noreferrer" class="footer-link capitalize" aria-label="${platform}">${platform}</a>`
      )
      .join("");
  });

  /* Copyright year */
  document.querySelectorAll("[data-config='year']").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}
