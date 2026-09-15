// Restore the theme before paint, even when storage is unavailable.
(() => {
  let theme = "dark";
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") theme = saved;
  } catch {
    /* Keep the default theme. */
  }
  document.documentElement.dataset.theme = theme;
})();
