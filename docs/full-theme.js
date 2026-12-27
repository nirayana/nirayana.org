// SPDX-License-Identifier: MIT
// Light/dark theme control shared by the home page and the 404 page.
(() => {
  "use strict";

  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;

  const label = toggle.querySelector(".theme-label");
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const meta = document.querySelector('meta[name="theme-color"]');
  const storageKey = "nirayana-theme";

  const current = () => root.dataset.theme === "dark" ? "dark" : "light";
  const saved = () => {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  };

  function sync() {
    const theme = current();
    const next = theme === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-pressed", String(theme === "dark"));
    toggle.setAttribute("aria-label", `Switch to ${next} theme`);
    toggle.title = `Switch to ${next} theme`;
    if (label) label.textContent = next === "dark" ? "Dark" : "Light";
    if (meta) meta.content = theme === "dark" ? "#0e0e11" : "#fbfbf8";
  }

  function apply(theme, persist) {
    if (persist) {
      try { localStorage.setItem(storageKey, theme); } catch { /* Private mode can refuse storage. */ }
    }
    const update = () => {
      root.dataset.theme = theme;
      sync();
    };
    if (!reduced.matches && typeof document.startViewTransition === "function") {
      // The ripple starts at the button and ends past the farthest corner.
      const box = toggle.getBoundingClientRect();
      const x = box.left + box.width / 2, y = box.top + box.height / 2;
      root.style.setProperty("--ripple-x", `${x}px`);
      root.style.setProperty("--ripple-y", `${y}px`);
      root.style.setProperty("--ripple-end", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 160}px`);
      document.startViewTransition(update).ready.catch(() => { /* A resize can cut the ripple short. The theme still changes. */ });
    } else {
      update();
    }
  }

  toggle.addEventListener("click", () => {
    apply(current() === "dark" ? "light" : "dark", true);
  });

  system.addEventListener("change", (event) => {
    if (!saved()) apply(event.matches ? "dark" : "light", false);
  });

  sync();
})();
