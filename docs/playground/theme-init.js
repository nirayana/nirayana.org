(() => {
  const root = document.documentElement;
  root.classList.add("js");
  let saved = null;
  try { saved = localStorage.getItem("nirayana-theme"); } catch { /* Storage can be unavailable. */ }
  const theme = saved === "light" || saved === "dark"
    ? saved
    : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#0e0e11" : "#fbfbf8";
})();
