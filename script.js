/* Portfolio interactions and editable social profile URLs */
const SOCIAL_LINKS = {
  github: "https://github.com/nirajshresthaa-spidey",
  linkedin: "", // Add your LinkedIn profile URL
  facebook: ""  // Add your Facebook profile URL
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const year = document.getElementById("year");

  // Automatically update the footer year.
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation.
  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks?.classList.toggle("open", !isOpen);
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks?.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // Highlight the navigation link for the section currently in view.
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));

    // Reveal elements as they enter the viewport.
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
  } else {
    document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  }

  // Set social links only when a real URL has been supplied.
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    const label = link.getAttribute("aria-label") || link.textContent.trim();
    const key = label.toLowerCase();
    if (SOCIAL_LINKS[key]) {
      link.href = SOCIAL_LINKS[key];
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.classList.remove("placeholder-link");
      link.removeAttribute("data-placeholder");
    } else {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        alert(link.dataset.placeholder || "Add your profile URL in js/script.js first.");
      });
    }
  });

  // Front-end validation only: this form does not transmit or save messages.
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.classList.remove("error");

    if (!form.checkValidity()) {
      form.reportValidity();
      feedback.textContent = "Please complete each field with valid information.";
      feedback.classList.add("error");
      return;
    }

    feedback.textContent = "Your message is valid, but it has not been sent. Connect a form service to receive submissions.";
    form.reset();
  });
});
