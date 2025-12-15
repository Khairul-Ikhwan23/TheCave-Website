// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when clicking a nav link (on mobile)
  navList.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.matches(".nav-link")) {
      navList.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Smooth scroll for internal anchor links & service "Book" buttons
const smoothScrollLinks = document.querySelectorAll(
  'a[href^="#"], button[data-scroll-target]'
);

const offsetScrollTo = (targetEl) => {
  const nav = document.querySelector(".site-header");
  const rect = targetEl.getBoundingClientRect();
  const absoluteTop = rect.top + window.scrollY;
  const offset = nav ? (nav.getBoundingClientRect().height || 0) + 12 : 72;

  window.scrollTo({
    top: absoluteTop - offset,
    behavior: "smooth",
  });
};

smoothScrollLinks.forEach((el) => {
  el.addEventListener("click", (event) => {
    const isButton = el instanceof HTMLButtonElement;
    const href = !isButton && el instanceof HTMLAnchorElement ? el.getAttribute("href") : null;
    const targetSelector =
      (isButton && el.getAttribute("data-scroll-target")) ||
      (href && href.startsWith("#") ? href : null);

    if (!targetSelector || targetSelector === "#") return;

    const targetEl = document.querySelector(targetSelector);
    if (!targetEl) return;

    event.preventDefault();
    offsetScrollTo(targetEl);
  });
});

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}


