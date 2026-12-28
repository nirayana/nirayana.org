"use strict";
// Copy buttons for every .copyline on the page.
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

// The demo: three questions in one chat, around the real canvas. Everything on screen follows one clock,
// so it can stop anywhere. This page plays the part of the AI app, with one saved example.
const demo = document.getElementById("demo");
if (demo) {
  const SCENES = [
    { view: "wheel", ask: "Where was the Moon when I was born? 12 May 1990, 2:30 pm, Delhi.",
      reply: "Your Moon was in Scorpio, just past full. Tradition gives Scorpio deep feeling, kept quiet. Want to see the sky over Delhi that afternoon?" },
    { view: "sky", ask: "Yes. What was above me?",
      reply: "The Sun, with Mercury, Venus and Jupiter hidden in its light. Your Moon had not risen yet. Want to see which chapter of life you are in?" },
    { view: "life", ask: "Which chapter of my life am I in?",
      reply: "Tradition gives these years to the Sun, until 2028. The twenty before them belonged to Venus. What changed for you around 2022?" },
  ];
  const TYPE = 28, SEND = 350, THINK = 500, TOOL = 1300, DRAW = 3000, SPEAK = 4300, WORD = 75, STAY = 5200;
  for (const scene of SCENES) {
    scene.sent = scene.ask.length * TYPE + SEND;
    scene.words = scene.reply.split(" ");
    scene.length = scene.sent + SPEAK + scene.words.length * WORD + STAY;
  }
  const at = (id) => document.getElementById(id);
  const canvas = at("demo-canvas"), chat = at("demo-chat"), you = at("demo-you"), tool = at("demo-tool"), reply = at("demo-reply");
  const typed = at("demo-typed"), play = at("demo-play"), sendMark = demo.querySelector(".demo-send"), picks = [...document.querySelectorAll(".demo-pick")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0, clock = 0, playing = !calm, seen = false, ready = false, last = 0, down = false, marked = false;

  // The AI app's side of the conversation with the canvas.
  const example = fetch("assets/canvas/example.json").then((response) => response.json());
  const theme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  const send = (message) => canvas.contentWindow.postMessage({ jsonrpc: "2.0", ...message }, location.origin);
  const result = (value) => ({ content: [{ type: "text", text: JSON.stringify(value) }], structuredContent: value });
  const drawSky = async () => {
    const { sky } = await example;
    send({ method: "ui/notifications/tool-result", params: result({ ...sky, view: SCENES[index].view }) });
  };
  addEventListener("message", async ({ source, data: message }) => {
    if (source !== canvas.contentWindow || message?.jsonrpc !== "2.0") return;
    const { id, method, params } = message;
    if (method === "ui/initialize") {
      send({ id, result: { protocolVersion: params.protocolVersion, hostInfo: { name: "nirayana.org", version: "1" },
        hostCapabilities: { serverTools: {}, message: {}, updateModelContext: {} }, hostContext: { theme: theme() } } });
    } else if (method === "ui/notifications/initialized") {
      const page = canvas.contentDocument;
      // Fit every view to the frame: the picture takes what the words and controls leave.
      const fit = page.createElement("style");
      fit.textContent = `:root { --room: calc(100vh - 192px); } #app { padding: 12px 14px; gap: 10px; } #how { display: none; } body { overflow-x: hidden; } #actions { display: none !important; }
        #stage { min-height: var(--room); } #stage > svg { width: min(100%, var(--room)); }
        .domes figure { flex: 0 1 min(47%, var(--room) - 28px); } .life { gap: 0; } .life summary { min-height: calc(var(--room) / 9); }
        @media (max-width: 560px) { :root { --room: calc(100vh - 246px); } #views { display: none; } .domes figure { flex-basis: calc(var(--room) - 28px); } }`;
      page.head.append(fit);
      for (const type of ["pointerdown", "keydown"]) page.addEventListener(type, () => setPlaying(false));
      ready = true;
      start(index, calm);
    } else if (method === "tools/call") {
      const { window: moves, periods } = await example;
      send({ id, result: result(params.name === "get_life_periods" ? periods : moves) });
    } else if (method && id !== undefined) send({ id, result: {} });
  });
  new MutationObserver(() => send({ method: "ui/notifications/host-context-changed", params: { theme: theme() } }))
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  function setPlaying(next) {
    playing = next;
    demo.classList.toggle("is-paused", !playing);
    play.classList.toggle("is-off", !playing);
    play.setAttribute("aria-label", playing ? "Pause the demo" : "Play the demo");
  }

  /** Begin a scene, or show its end at once for people who prefer less motion. */
  function start(next, finished = false) {
    index = next;
    const scene = SCENES[index];
    clock = finished ? scene.length : 0;
    down = marked = false;
    demo.classList.add("is-cut");
    you.textContent = scene.ask;
    reply.replaceChildren(...scene.words.flatMap((word) => {
      const span = document.createElement("span");
      span.textContent = word;
      return [span, " "];
    }));
    chat.scrollTop = 0;
    picks.forEach((pick, place) => {
      pick.toggleAttribute("aria-current", place === index);
      pick.style.setProperty("--done", place < index ? 1 : 0);
    });
    draw();
    void demo.offsetHeight;
    demo.classList.remove("is-cut");
    void drawSky();
  }

  function draw() {
    const scene = SCENES[index], since = clock - scene.sent, sent = since >= 0;
    const letters = Math.min(scene.ask.length, Math.floor(clock / TYPE));
    const typing = !sent && letters > 0;
    const text = typing ? scene.ask.slice(0, letters) : "Ask anything";
    if (typed.textContent !== text) typed.textContent = text;
    typed.classList.toggle("is-empty", !typing);
    typed.classList.toggle("is-typing", typing);
    sendMark.classList.toggle("is-ready", typing);
    sendMark.classList.toggle("is-sent", typing && letters === scene.ask.length && since > -140);
    you.classList.toggle("is-in", sent);
    tool.classList.toggle("is-in", since >= THINK);
    demo.classList.toggle("is-working", since >= THINK && since < DRAW);
    const status = since < TOOL ? "Thinking" : since < DRAW ? "Using Nirayana" : "Used Nirayana";
    if (at("demo-status").textContent !== status) at("demo-status").textContent = status;
    const drawn = since >= DRAW;
    canvas.classList.toggle("is-in", drawn);
    canvas.inert = !drawn;
    if (drawn && !down) {
      down = true;
      chat.scrollTo({ top: chat.scrollHeight, behavior: calm ? "auto" : "smooth" });
    }
    const said = Math.floor((since - SPEAK) / WORD);
    [...reply.children].forEach((word, place) => word.classList.toggle("is-in", place < said));
    if (scene.view === "wheel" && said > 2 && !marked && !calm) {
      marked = true; // The Moon lights up as the answer names it.
      canvas.contentDocument.querySelector('.graha[aria-label="Moon"][aria-pressed="false"]')?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
    picks[index].style.setProperty("--done", Math.min(1, clock / scene.length));
  }

  function tick(now) {
    const passed = Math.min(100, now - last); // A hidden tab does not skip ahead.
    last = now;
    if (playing && seen && ready) {
      clock += passed;
      if (clock >= SCENES[index].length) start((index + 1) % SCENES.length);
      else draw();
    }
    requestAnimationFrame(tick);
  }
  play.addEventListener("click", () => {
    if (!playing && clock >= SCENES[index].length) start(index);
    setPlaying(!playing);
  });
  for (const pick of picks) pick.addEventListener("click", () => {
    if (!ready) return;
    start(Number(pick.dataset.scene), calm);
    if (!calm) setPlaying(true);
  });
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: 0.25 }).observe(demo);
  setPlaying(playing);
  requestAnimationFrame(tick);
  canvas.src = canvas.dataset.src; // Loaded only once this page is listening.
}

// ChatGPT: put the listing's address here once it exists, and every ChatGPT button starts working.
const CHATGPT = "";
if (CHATGPT) for (const link of document.querySelectorAll("[data-chatgpt]")) {
  link.href = CHATGPT;
  link.target = "_blank";
  link.rel = "noopener";
  link.title = "Nirayana for ChatGPT";
  if (link.hasAttribute("aria-label")) link.setAttribute("aria-label", "Nirayana for ChatGPT, opens in a new tab");
  link.removeAttribute("aria-disabled");
  link.removeAttribute("role");
  const label = link.querySelector("[data-chatgpt-label]");
  if (label) label.textContent = "Add to ChatGPT";
}

// The set-up prompt: a panel under its button, over the page, so nothing moves.
const agentButton = document.getElementById("agent-open"), agentPanel = document.getElementById("agent-panel");
const installPrompt = document.getElementById("install-prompt");
const fillInstallPrompt = () => { installPrompt.value = "Set up Nirayana for me, so you can look up where the planets were instead of guessing, and we can build with it.\n\n1. Start on this computer, with the command-line tool. The calculation then stays here. If you can run commands, check for it with \"nirayana --version\" and update it if it is old. If it is missing, run \"brew install nirayana/tap/nirayana\", then \"nirayana fetch-data\" to get 33 MB of planet data from NASA JPL.\n2. If we are inside a code project, add the library to it too: \"npm install nirayana@1.2.0\" for TypeScript, \"pip install nirayana==1.2.0\" for Python, or the Swift package https://github.com/nirayana/nirayana.git at version 1.2.0. The guide is at https://github.com/nirayana/nirayana.\n3. Only if you can't install anything here, add this MCP server instead: https://mcp.nirayana.org/mcp. It needs no account. Dates, times and places I ask about will be sent there for the calculation. If you can't add it yourself, tell me where to click.\n4. Test it. On 25 December 2026 at 18:00 UTC, in the Lahiri sidereal zodiac, the Sun is at 9°42'56\" Sagittarius. If you get anything else, stop and tell me.\n5. Tell me what you installed. Then ask me what I want to make.\n\nEvery route uses the same NASA data and gives the same positions. Install nothing else, and never estimate a position yourself."; };
if (agentButton) {
  const show = (open) => {
    agentPanel.hidden = !open;
    agentButton.setAttribute("aria-expanded", String(open));
    if (open) fillInstallPrompt();
    if (open) agentPanel.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  agentButton.addEventListener("click", () => show(agentPanel.hidden));
  addEventListener("pointerdown", ({ target }) => { if (!agentPanel.hidden && !target.closest("#agent-panel, #agent-open")) show(false); });
  addEventListener("blur", () => { if (document.activeElement?.id === "demo-canvas") show(false); });
  addEventListener("keydown", ({ key }) => {
    if (key !== "Escape" || agentPanel.hidden) return;
    show(false);
    agentButton.focus();
  });
}
for (const button of document.querySelectorAll(".copy-prompt")) button.addEventListener("click", async () => {
  const prompt = installPrompt;
  fillInstallPrompt();
  try {
    await navigator.clipboard.writeText(prompt.value);
    button.textContent = "Copied";
  } catch {
    if (agentPanel.hidden) agentButton.click();
    prompt.select();
    button.textContent = "Selected";
  }
  setTimeout(() => { button.textContent = "Copy prompt"; }, 2400);
});

// Code tabs
const tabs = [...document.querySelectorAll('[role="tab"]')];
const select = (tab) => {
  for (const other of tabs) {
    const on = other === tab;
    other.setAttribute("aria-selected", String(on));
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.getAttribute("aria-controls")).hidden = !on;
  }
};
tabs.forEach((tab, place) => {
  tab.addEventListener("click", () => select(tab));
  tab.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = tabs[(place + step + tabs.length) % tabs.length];
    select(next);
    next.focus();
  });
});
