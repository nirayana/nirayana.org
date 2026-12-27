# nirayana.org

The website for [Nirayana](https://github.com/nirayana/nirayana): the home page and a Playground, served from `docs/` by GitHub Pages.

The pages load nothing from other sites and need no build step to serve.

## Data

`docs/data/` holds daily sidereal longitudes for 1900–2099. The release library generates them, and the pages read planet positions from these files.

```sh
cd tools/ephemeris-data
swift build -c release            # uses the published nirayana 1.1.2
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

## Opening on 4 January 2027

`main` shows a countdown until then. `.github/workflows/open.yml` moves `main` to the `launch` branch, which holds the full site, at 18:00 UTC.

MIT licence. City data is CC BY 4.0, from GeoNames. ERFA routines are BSD-3-Clause.
