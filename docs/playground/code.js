// SPDX-License-Identifier: MIT
// Write the same calculation in TypeScript, Swift and Python.

export const BODIES = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto",
  "mean_node", "true_node"];

const camel = (name) => name.replace(/_(.)/g, (_, letter) => letter.toUpperCase());

function wrap(items, indent) {
  const half = Math.ceil(items.length / 2);
  return `${indent}${items.slice(0, half).join(", ")},\n${indent}${items.slice(half).join(", ")}`;
}

/** Source for the same calculation in each language. `chart` is { ut, latitude, longitude, ayanamsa }. */
export function snippets({ ut, latitude, longitude, ayanamsa }) {
  const { year, month, day, hours, minutes } = ut;
  const hour = minutes ? `${hours} + ${minutes} / 60` : `${hours}`;
  const date = `${year}, ${month}, ${day}`;
  const tropical = ayanamsa === "tropical";
  const placed = latitude !== undefined;
  return {
    typescript: `import { Ayanamsa, Ephemeris, Instant } from 'nirayana';

const file = await fetch('de440.bsp');
const eph = new Ephemeris(await file.arrayBuffer());
const t = Instant.fromCalendar(${date}, ${hour}); // UT1
const zodiac = ${tropical ? "new Ayanamsa('tropical')" : `new Ayanamsa('${ayanamsa}', { anchorMode: 'reference_j2000' })`};

for (const body of [
${wrap(BODIES.map((body) => `'${body}'`), "  ")},
] as const) {
  console.log(body, eph.position(body, t, { zodiac }).longitude);
}
${placed ? `
const angles = t.angles({ latitude: ${latitude}, longitude: ${longitude}, zodiac });
console.log('ascendant', angles.ascendant);
` : ""}`,
    swift: `import Foundation
import Nirayana

let eph = try Ephemeris(url: URL(fileURLWithPath: "de440.bsp"))
let t = try Instant(year: ${year}, month: ${month}, day: ${day}, hour: ${hour}) // UT1
let zodiac = ${tropical ? "Zodiac.tropical" : `try Zodiac.sidereal(Ayanamsa(.${camel(ayanamsa)}, anchorMode: .referenceJ2000))`}

let bodies: [Body] = [
${wrap(BODIES.map((body) => `.${camel(body)}`), "    ")},
]
for body in bodies {
    print(body.rawValue, try eph.position(body, at: t, zodiac: zodiac).longitude)
}
${placed ? `
let angles = try t.angles(latitude: ${latitude}, longitude: ${longitude}, zodiac: zodiac)
print("ascendant", angles.ascendant)
` : ""}`,
    python: `from nirayana import Ayanamsa, Ephemeris, Instant

eph = Ephemeris("de440.bsp")
t = Instant.from_calendar(${date}, hour=${hour})  # UT1
zodiac = ${tropical ? 'Ayanamsa("tropical")' : `Ayanamsa("${ayanamsa}", anchor_mode="reference_j2000")`}

for body in (
${wrap(BODIES.map((body) => `"${body}"`), "    ")},
):
    print(body, eph.position(body, t, zodiac=zodiac).longitude)
${placed ? `
angles = t.angles(latitude=${latitude}, longitude=${longitude}, zodiac=zodiac)
print("ascendant", angles.ascendant)
` : ""}`,
  };
}
