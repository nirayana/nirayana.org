"use strict";
// Preview only: copy buttons for the new sections.
for (const button of document.querySelectorAll(".copyline button")) {
  const code = button.previousElementSibling;
  const name = button.getAttribute("aria-label");
  button.setAttribute("aria-live", "polite");
  const say = (text) => { button.textContent = text; button.setAttribute("aria-label", text); };
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      say("Copied");
    } catch {
      getSelection().selectAllChildren(code);
      say("Selected");
    }
    setTimeout(() => { say("Copy"); button.setAttribute("aria-label", name); }, 2400);
  });
}

// The sample chat plays once, when it is first reached.
const chat = document.querySelector(".chat");
if (chat && "IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches
    && chat.getBoundingClientRect().top > innerHeight) {
  chat.classList.add("waiting");
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    seen.disconnect();
    chat.classList.remove("waiting");
  }, { rootMargin: "0px 0px -40% 0px" });
  seen.observe(chat);
}

// On phones the positions table starts short.
const readout = document.querySelector("#readout");
const table = readout && readout.closest("table");
if (table) {
  const key = new Set(["Sun", "Moon", "Saturn"]);
  const mark = () => {
    for (const row of readout.rows) row.classList.toggle("key-body", key.has(row.cells[0].textContent.trim()));
    return readout.rows.length;
  };
  const shorten = () => {
    const count = mark();
    if (!count) return false;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip show-all";
    button.setAttribute("aria-controls", "readout");
    const label = (open) => { button.textContent = open ? "Show fewer" : `Show all ${count}`; button.setAttribute("aria-expanded", String(open)); };
    button.addEventListener("click", () => label(!table.classList.toggle("is-short")));
    table.classList.add("is-short");
    label(false);
    table.after(button);
    return true;
  };
  if (!shorten()) {
    const rows = new MutationObserver(() => { if (readout.rows.length >= 9 && shorten()) rows.disconnect(); });
    rows.observe(readout, { childList: true });
  }
}
