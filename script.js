/* ==========================================================================
   YOURBRAND — SITE SCRIPT
   Beginner note: this file has 4 small, separate features.
   You can read each one on its own — they don't depend on each other.
   ========================================================================== */

/* ---- EDIT ME: your contact email, used by the contact form below ---- */
const CONTACT_EMAIL = "YOUR-EMAIL@example.com";

document.addEventListener("DOMContentLoaded", () => {

  /* 1) MOBILE MENU TOGGLE ------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close the mobile menu after tapping a link
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* 2) SHOP CATEGORY FILTER ---------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-pill");
  const productCards = document.querySelectorAll(".product-card");
  const filterEmpty = document.getElementById("filterEmpty");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");

      const category = button.dataset.filter;
      let visibleCount = 0;

      productCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.classList.toggle("is-hidden", !matches);
        if (matches) visibleCount++;
      });

      filterEmpty.hidden = visibleCount !== 0;
    });
  });

  /* 3) CONTACT FORM — opens the user's email app with the message filled in */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent(`New message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    if (CONTACT_EMAIL.includes("YOUR-EMAIL")) {
      formStatus.textContent = "Please replace YOUR-EMAIL@example.com in script.js with your real email first.";
      return;
    }
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    formStatus.textContent = "Opening your email app... if nothing happens, email us directly at " + CONTACT_EMAIL;
  });

  /* 4) SCROLL REVEAL ANIMATION -------------------------------------------- */
  const revealTargets = document.querySelectorAll(
    ".product-card, .faq-item, .about-copy, .about-visual, .contact-copy, .contact-form"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => observer.observe(el));

  /* 5) FOOTER YEAR ---------------------------------------------------------*/
  document.getElementById("year").textContent = new Date().getFullYear();
});
