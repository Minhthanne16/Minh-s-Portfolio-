// Project content and links are available without JavaScript.
const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
function updateThemeControl() {
  const dark = root.dataset.theme === "dark";
  themeToggle.setAttribute(
    "aria-label",
    `Chuyển sang giao diện ${dark ? "sáng" : "tối"}`,
  );
  themeToggle.setAttribute("aria-pressed", String(!dark));
  themeToggle.querySelector("span").textContent = dark ? "☼" : "☾";
  document.querySelector('meta[name="theme-color"]').content = dark
    ? "#101411"
    : "#f6f7f2";
}
updateThemeControl();
themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    /* Storage may be unavailable. */
  }
  updateThemeControl();
});

const menuButton = document.querySelector("#hamburger");
const menu = document.querySelector("#nav-menu");
const mobileQuery = window.matchMedia("(max-width: 600px)");
function setMenu(open, restoreFocus = false) {
  menu.classList.toggle("active", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  if (restoreFocus) menuButton.focus();
}
menuButton.addEventListener("click", () =>
  setMenu(menuButton.getAttribute("aria-expanded") !== "true"),
);
menu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("active"))
    setMenu(false, true);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("#navbar")) setMenu(false);
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest("#navbar")) setMenu(false);
});
mobileQuery.addEventListener("change", () => setMenu(false));

const filters = [...document.querySelectorAll(".filter-btn")];
const cards = [...document.querySelectorAll(".project-card")];
filters.forEach((button) =>
  button.addEventListener("click", () => {
    filters.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    let count = 0;
    cards.forEach((card) => {
      card.hidden =
        button.dataset.filter !== "all" &&
        card.dataset.category !== button.dataset.filter;
      if (!card.hidden) count++;
    });
    document.querySelector("#filter-status").textContent =
      `Hiển thị ${count} dự án`;
  }),
);

if ("IntersectionObserver" in window) {
  const navLinks = [...menu.querySelectorAll("a")];
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
  );
  document
    .querySelectorAll("main section")
    .forEach((section) => sectionObserver.observe(section));
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(".section-heading, .skill-card, .about-copy")
      .forEach((element) => {
        element.classList.add("reveal-ready");
        revealObserver.observe(element);
      });
  }
}
document.querySelector("#year").textContent = new Date().getFullYear();
