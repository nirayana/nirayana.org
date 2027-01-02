# nirayana.org

The website for [Nirayana](https://github.com/nirayana/nirayana): the home page and a Playground, served from `docs/` by GitHub Pages.

The pages load nothing from other sites and need no build step to serve.

## Data

`docs/data/` holds daily sidereal longitudes for 1900–2099. The release library generates them, and the pages read planet positions from these files.

```sh
cd tools/ephemeris-data
swift build -c release            # uses the historical data-generator pin (1.1.2)
# or: NIRAYANA_PATH=/path/to/nirayana swift build -c release
.build/release/ephemeris-data /path/to/de440.bsp ../../docs/data
```

There is one file per decade: 8 bodies plus the ayanamsa, stored as little-endian UInt16 values, about 64 KB each. `index.json` describes the layout. `sample.json` holds the full-precision value quoted in the code example.

## Playground

`docs/playground/` is the same wheel with a date, time and place picker. Only the rising sign is calculated in the browser. `engine.js` holds the small part of the TypeScript library that does it, and `docs/assets/canvas/view.html` is the picture the MCP server draws in a chat. Rebuild both from a built copy of the server:

```sh
node tools/playground/build.mjs /path/to/nirayana/mcp/server
```

`places.tsv` lists 12,000 cities from [GeoNames](https://www.geonames.org/), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). What people type is not sent anywhere.

## Preview

```sh
python3 -m http.server 4321 --bind 127.0.0.1 --directory docs
```

## Agent reference

The readable [Agent mode](https://nirayana.org/agents/) and plain-text mirror
`docs/llms-full.txt` are generated from the single authored Markdown source
`docs/agents/index.md`. The public `docs/llms.txt` is a small resource index.
All routes are static and crawlable without executing JavaScript.

When the published library version changes, keep the homepage, Playground and resource index aligned with the Markdown reference. After editing, regenerate and check the matching views:

```sh
node tools/agent-reference.mjs
node tools/agent-reference.mjs --check
```

## Published

Nirayana 1.2.0 launched on 27 December 2026. The full website is published from `main` immediately; no countdown or scheduled opening is needed. The historical data-generator pin above is not the public installation version. The current library installation is [v1.2.1](https://github.com/nirayana/nirayana/blob/1.2.1/README.md#install) for Swift, Python and TypeScript.

MIT licence. City data is CC BY 4.0, from GeoNames. ERFA routines are BSD-3-Clause.
