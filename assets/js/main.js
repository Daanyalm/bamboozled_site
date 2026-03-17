(function () {
  "use strict";

  const header = document.querySelector("[data-site-header]");
  const mobileToggle = document.querySelector("[data-mobile-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");
  const backToTop = document.querySelector("[data-back-to-top]");
  const faqButtons = document.querySelectorAll("[data-faq-button]");
  const waitlistForms = document.querySelectorAll("[data-waitlist-form]");

  const syncHeader = () => {
    if (!header) {
      return;
    }

    header.classList.toggle("is-sticky", window.scrollY > 16);
  };

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.classList.toggle("hidden");
    });

    document.querySelectorAll("[data-mobile-menu] a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileMenu.classList.add("hidden");
      });
    });
  }

  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const answer = button.parentElement?.querySelector("[data-faq-answer]");
      const icon = button.querySelector("[data-faq-icon]");
      const expanded = button.getAttribute("aria-expanded") === "true";

      button.setAttribute("aria-expanded", String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
      if (icon) {
        icon.textContent = expanded ? "+" : "-";
      }
    });
  });

  if (backToTop) {
    const toggleBackToTop = () => {
      backToTop.classList.toggle("hidden", window.scrollY < 400);
    };

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", toggleBackToTop);
    toggleBackToTop();
  }

  waitlistForms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      const action = form.getAttribute("action") || "";
      const placeholder = action.includes("PASTE_YOUR_KIT_FORM_ACTION_HERE");

      if (!placeholder) {
        return;
      }

      event.preventDefault();
      const message = form.querySelector("[data-form-message]");

      if (message) {
        message.textContent =
          "Add your real Kit form action to this form and submissions will start flowing.";
        message.classList.remove("hidden");
      }
    });
  });

  window.addEventListener("scroll", syncHeader);
  syncHeader();
})();
