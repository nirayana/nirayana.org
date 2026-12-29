/* No profile or preference collection: copy public Markdown on explicit click. */
(() => {
  if (!navigator.clipboard?.writeText) return;
  const status = document.querySelector("#copy-status");
  document.querySelectorAll("button[data-copy]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        const response = await fetch(button.dataset.copy, {credentials:"omit"});
        if (!response.ok) throw Error("Unavailable");
        await navigator.clipboard.writeText(await response.text());
        button.textContent = "Copied";
        status.textContent = button.getAttribute("aria-label").replace("Copy ", "") + " copied.";
      } catch {
        status.textContent = "Couldn't copy automatically. Open Read Markdown to copy the file.";
        button.textContent = "Try again";
      }
      setTimeout(() => button.textContent = "Copy skill", 2400);
    });
  });
})();
