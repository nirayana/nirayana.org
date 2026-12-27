# nirayana.org

The website for [Nirayana](https://github.com/nirayana/nirayana): a static page with a sky wheel, served from `docs/` by GitHub Pages.

The page loads no third-party resources and has no build step.

## Data

`docs/data/` holds daily sidereal longitudes for 1900–2099. The release library generates them; nothing on the site computes positions itself.

```sh
cd tools/ephemeris-data
swift build -c release            # uses the published nirayana 1.1.2
# or: NIRAYANA_PATH=/path/to/nirayana swift build -c release
.build/release/ephemeris-data /path/to/de440.bsp ../../docs/data
```

There is one file per decade: 8 bodies plus the ayanamsa, stored as little-endian UInt16 values, about 64 KB each. `index.json` describes the layout. `sample.json` holds the full-precision value quoted in the code example.

## Preview

```sh
python3 -m http.server 4321 --bind 127.0.0.1 --directory docs
```

## Opening on 4 January 2027

`main` shows a countdown until then. `.github/workflows/open.yml` moves `main` to the `launch` branch, which holds the full site, at 18:00 UTC.

MIT licence.
