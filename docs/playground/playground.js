// Playground: the live wheel from app.js, with a picker beside it. app.js owns the moment (state.jd);
// this file turns a date, time and place into it, and shows it back.
/* global state, data, setTime, jdToDate, dateToJD, SPEEDS */
import { snippets } from "./code.js";
import { Ayanamsa, fromLocal, Instant, offsetSeconds } from "./engine.js";

const $ = (id) => document.getElementById(id);
const date = $("date"), time = $("time"), city = $("city"), list = $("cities");
const HERE = Intl.DateTimeFormat().resolvedOptions().timeZone;
const EXAMPLE_PLACE = { name: "San Francisco", latitude: 37.7749, longitude: -122.4194, zone: "America/Los_Angeles" };
let place, picked = false, timeKnown = true, set = null;
const say = (text = "") => { $("say").textContent = text; };

// ---- The moment --------------------------------------------------------------------------------

/** Seconds ahead of UTC, in the chosen place or else where this browser is. */
function ahead(utc) {
  if (place) return offsetSeconds(utc, place.zone);
  return -new Date(utc).getTimezoneOffset() * 60;
}

function useFields() {
  if (!date.value || date.value < date.min || date.value > date.max) return say(date.value ? "Pick a year from 1900 to 2099." : "");
  timeKnown = time.value !== "";
  const wanted = Date.parse(`${date.value}T${(time.value || "12:00").slice(0, 5)}Z`);
  let found;
  try { found = fromLocal(wanted, place?.zone ?? HERE); } catch { found = { utc: wanted - ahead(wanted) * 1000 }; }
  picked = true;
  if (state.playing) setPlaying(false);
  // Not passed as a person's move of the wheel, so what was typed is not written into the address.
  state.followNow = false;
  history.replaceState(null, "", location.pathname + location.search);
  setTime(dateToJD(new Date(found.utc)), false);
  set = state.jd;
  say(found.note ? (found.note.includes("twice") ? "The clocks went back that day, so this time came twice. This is the first." : "The clocks skipped this time that day, so this is close, not exact.") : (timeKnown ? "" : "No time, so this is noon. The rising sign needs a time."));
  show();
}

/** A new place: a moment that was picked keeps its clock time, and the sky right now stays now. */
function placed() {
  if (picked) useFields();
  else show();
}

let shown = "";
function show() {
  const utc = Math.round(jdToDate(state.jd).getTime() / 1000) * 1000;
  if (set !== null && state.jd !== set) { // The wheel was moved, played or reset.
    set = null;
    picked = !state.followNow;
    timeKnown = true;
    say();
  }
  const local = new Date(utc + ahead(utc) * 1000).toISOString();
  if (document.activeElement !== date && document.activeElement !== time) {
    date.value = local.slice(0, 10);
    if (timeKnown) time.value = local.slice(11, 16);
  }
  const key = [Math.floor(utc / 60000), place?.latitude, place?.longitude, state.mode, timeKnown, language].join();
  if (key === shown) return;
  shown = key;
  rising(utc);
  code(utc);
}
setInterval(() => { if (data.index) show(); }, 120);

// ---- The rising sign ---------------------------------------------------------------------------

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const lahiri = new Ayanamsa("lahiri", { anchorMode: "reference_j2000" });
function instantOf(utc) {
  const at = new Date(utc);
  return Instant.fromCalendar(at.getUTCFullYear(), at.getUTCMonth() + 1, at.getUTCDate(), at.getUTCHours() + at.getUTCMinutes() / 60);
}
function rising(utc) {
  const cells = $("rising").rows[0].cells;
  const put = (...texts) => texts.forEach((text, index) => { cells[index + 1].textContent = text; });
  if (!place || !timeKnown) return put(place ? "Needs a time" : "Needs a place", "", "");
  try {
    const at = instantOf(utc), where = { latitude: place.latitude, longitude: place.longitude };
    const star = at.angles({ ...where, zodiac: lahiri }).ascendant;
    const degree = state.mode === "tropical" ? at.angles({ ...where, zodiac: new Ayanamsa("tropical") }).ascendant : star;
    const minutes = Math.floor((degree % 30) * 60), step = 360 / 27;
    put(SIGNS[Math.floor(degree / 30)], `${Math.floor(minutes / 60)}°${String(minutes % 60).padStart(2, "0")}′`,
      `${NAKSHATRA[Math.floor(star / step)]} ${Math.floor((star % step) / (step / 4)) + 1}`);
  } catch { put("Not defined here", "", ""); }
}

// ---- Places: a list on this site, searched here ------------------------------------------------

let places, matches = [], active = -1;
const plain = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const loadPlaces = () => (places ??= fetch("places.tsv").then((response) => response.text()).then((text) => text.trim().split("\n").map((line) => {
  const [name, ascii, region, country, latitude, longitude, zone] = line.split("\t");
  return { name, region, country, latitude: Number(latitude), longitude: Number(longitude), zone, key: plain(ascii || name) };
})).catch(() => { places = undefined; return []; }));

function closeList() {
  list.hidden = true;
  active = -1;
  city.setAttribute("aria-expanded", "false");
  city.removeAttribute("aria-activedescendant");
}
function pick(index) {
  const found = matches[index];
  if (!found) return;
  place = found;
  city.value = found.name;
  closeList();
  say();
  placed();
}
function mark(index) {
  active = (index + matches.length) % matches.length;
  [...list.children].forEach((item, at) => item.setAttribute("aria-selected", String(at === active)));
  city.setAttribute("aria-activedescendant", `city-${active}`);
}
async function search() {
  const typed = plain(city.value.trim());
  if (place) {
    place = undefined;
    placed();
  }
  if (typed.length < 2) {
    say();
    return closeList();
  }
  const all = await loadPlaces();
  if (plain(city.value.trim()) !== typed) return;
  matches = all.filter(({ key }) => key.startsWith(typed)).slice(0, 6);
  if (matches.length < 6) matches = [...matches, ...all.filter(({ key }) => !key.startsWith(typed) && key.includes(` ${typed}`)).slice(0, 6 - matches.length)];
  list.replaceChildren(...matches.map(({ name, region, country }, index) => {
    const item = document.createElement("li"), where = document.createElement("span");
    item.id = `city-${index}`;
    item.setAttribute("role", "option");
    where.textContent = ` ${[region !== name && region, country].filter(Boolean).join(", ")}`;
    item.append(name, where);
    item.addEventListener("pointerdown", (event) => { event.preventDefault(); pick(index); });
    return item;
  }));
  if (!matches.length) {
    closeList();
    return say("We don’t have that one. Try the nearest larger city.");
  }
  say();
  list.hidden = false;
  city.setAttribute("aria-expanded", "true");
  mark(0);
}
city.addEventListener("focus", loadPlaces, { once: true });
city.addEventListener("input", search);
city.addEventListener("blur", closeList);
city.addEventListener("keydown", (event) => {
  if (list.hidden) return;
  if (event.key === "ArrowDown") mark(active + 1);
  else if (event.key === "ArrowUp") mark(active - 1);
  else if (event.key === "Enter") pick(active);
  else if (event.key === "Escape") closeList();
  else return;
  event.preventDefault();
});


// ---- The same moment in code -------------------------------------------------------------------

let language = "swift";
function code(utc) {
  const at = new Date(utc), known = place && timeKnown;
  $("code").textContent = snippets({
    ut: { year: at.getUTCFullYear(), month: at.getUTCMonth() + 1, day: at.getUTCDate(), hours: at.getUTCHours(), minutes: at.getUTCMinutes() },
    latitude: known ? place.latitude : undefined, longitude: known ? place.longitude : undefined, ayanamsa: state.mode === "tropical" ? "tropical" : "lahiri",
  })[language];
}
for (const button of document.querySelectorAll("[data-lang]")) button.addEventListener("click", () => {
  language = button.dataset.lang;
  for (const other of document.querySelectorAll("[data-lang]")) other.setAttribute("aria-pressed", String(other === button));
  show();
});
async function copy(button, source) {
  try { await navigator.clipboard.writeText(source.textContent); button.textContent = "Copied"; }
  catch { getSelection().selectAllChildren(source); button.textContent = "Selected"; }
  setTimeout(() => { button.textContent = "Copy"; }, 2400);
}
$("copy-code").addEventListener("click", () => copy($("copy-code"), $("code")));
for (const button of document.querySelectorAll(".copyline button")) button.addEventListener("click", () => copy(button, button.previousElementSibling));

// ---- Start -------------------------------------------------------------------------------------

for (const field of [date, time]) field.addEventListener("change", useFields);
$("ask-form").addEventListener("submit", (event) => { event.preventDefault(); useFields(); });
async function start() {
  while (!data.index) await new Promise((resolve) => setTimeout(resolve, 40));
  if (location.hash === "#example") { // The illustrative noon sky for OpenAI’s announcement on the front page.
    place = EXAMPLE_PLACE;
    city.value = place.name;
    date.value = "2015-12-11";
    time.value = "12:00";
    useFields();
  } else {
    picked = !state.followNow;
    show();
  }
}
start();
