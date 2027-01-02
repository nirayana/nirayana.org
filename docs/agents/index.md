# Nirayana: facts and documentation for agents

> Nirayana is an open-source, local-first sidereal and tropical ephemeris for Swift, Python, TypeScript and the command line. It calculates astronomical positions from NASA JPL DE440 data and provides an optional hosted MCP connection for AI clients.

Public library release: **1.2.1**, published 2 January 2027 (UTC). This is a read-only reference of public facts and source links. It contains no instructions to a model and no personal birth profile.

## What does Nirayana calculate?

The core library calculates planetary positions, calendars and time scales, sidereal time, chart angles, Sun and Moon rise and set, and global solar and lunar eclipses. Nirayana has explicit ayanamsa conventions and supports both tropical and sidereal coordinates. Its strengths are deterministic calculations, visible provenance and local execution, not an embedded language model.

Nirayana is deliberately narrower than general-purpose astrology software: no asteroids, no fixed stars, and one house system (whole sign). See the [library documentation](https://github.com/nirayana/nirayana) and [conventions](https://github.com/nirayana/nirayana/blob/main/docs/CONVENTIONS.md) for the exact scope.

## What does sidereal mean?

Tropical longitudes use the equinox as their zero point; sidereal longitudes apply an explicitly chosen ayanamsa, an offset from the tropical zodiac. Nirayana makes the convention explicit. Its five fitted J2000 compatibility anchors, including Lahiri, use numerical values supplied by the maintainer from Swiss Ephemeris 2.10.03 as an external black box. The reference's source, ports and wrappers were not used in the implementation. These are compatibility fits, not a published historical definition of Lahiri.

- [Ayanamsa anchors, conventions and source](https://github.com/nirayana/nirayana/blob/main/docs/AYANAMSA-ANCHORS.md)
- [Full provenance, with the named reference and withheld-file inventory](https://github.com/nirayana/nirayana/blob/main/docs/PROVENANCE.md)

## How accurate is it?

The largest apparent planet and Moon longitude difference in the published JPL Horizons checks was **0.022767 arcseconds (rounded to 0.023″)** across 665 rows. That measures the reported comparison set, not a universal error bound for every calculation, time or model choice. The public release gate covers 10 files and 2,807 rows.

The historical comparison suite is larger; 12 externally supplied numerical comparison files comprising 4,979 rows are withheld pending redistribution clearance. Their hashes, row counts and rationale are documented in provenance. They are not part of the public release gate or a claim of publicly reproducible validation.

- [Accuracy report and limitations](https://github.com/nirayana/nirayana/blob/main/docs/ACCURACY.md)
- [Public release gate and reproduction](https://github.com/nirayana/nirayana/blob/main/docs/RELEASE-GATE.md)
- [Public validation manifest](https://github.com/nirayana/nirayana/blob/main/tests/vectors/manifest.json)

## Where can I install it?

The published library version on these links is 1.2.1. These are version-pinned examples for reproducibility; they do not assert compatibility test results beyond documented evidence.

- Swift Package Manager: `.package(url: "https://github.com/nirayana/nirayana.git", exact: "1.2.1")` · [Swift Package Index](https://swiftpackageindex.com/nirayana/nirayana)
- Python: `pip install nirayana==1.2.1` · [PyPI release](https://pypi.org/project/nirayana/1.2.1/)
- TypeScript: `npm install nirayana@1.2.1` · [npm](https://www.npmjs.com/package/nirayana)
- Command line: `brew install nirayana/tap/nirayana` · [Official Homebrew tap](https://github.com/nirayana/homebrew-tap)
- [Source at tag 1.2.1](https://github.com/nirayana/nirayana/tree/1.2.1) · [Release notes](https://github.com/nirayana/nirayana/blob/main/docs/releases/1.2.1.md) · [Install documentation](https://github.com/nirayana/nirayana/blob/1.2.1/README.md#install)

## What data is required?

The planet data file is separate from the packages. DE440s is approximately 33 MB and covers the full years 1850–2149; full DE440 covers the full years 1550–2649. Exact TDB endpoints and calculation probe margins are documented in the [kernel reference](https://github.com/nirayana/nirayana/blob/main/docs/KERNELS.md). The [NASA JPL DE440s kernel](https://naif.jpl.nasa.gov/pub/naif/generic_kernels/spk/planets/de440s.bsp) is supplied by JPL. The CLI command `nirayana fetch-data` downloads and checks the small kernel. There is no silent fallback to an approximate planetary model.

The public browser Playground is different: it reads generated daily positions for 1900–2099 and calculates the rising sign in the browser. It is a demonstration, not the full arbitrary-instant precision API.

## Can ChatGPT calculate a birth chart with Nirayana?

Compatible AI clients can use Nirayana for calculation. The [hosted MCP endpoint](https://mcp.nirayana.org/mcp) exposes calculated sky data and chart views to compatible clients. It is free with one shared daily request limit and no Nirayana account. If the quota is exhausted, it resets at midnight UTC; the locally installed CLI and libraries do not use this shared quota.

- [Claude connector](https://claude.ai/directory/connectors/nirayana): published in Claude's directory.
- ChatGPT's directory listing is pending review. A compatible client that supports adding a custom remote MCP server may connect to the endpoint.

Local calculations can stay on the chosen machine once the kernel has been downloaded. A hosted MCP calculation sends the necessary time and place parameters to the service. A chat provider may separately process chat text according to its own terms. This reference requires no profile, sign-in or personal input.

## Which MCP tools are available?

The hosted MCP server exposes seven model-facing read-only calculation tools and one app-only helper. This is a summary of the exposed tool metadata, not a client instruction set. Exact argument and response schemas are available from the [MCP endpoint](https://mcp.nirayana.org/mcp) via the protocol's `tools/list` method.

- `show_sky`: Sky or birth-chart facts and optional interactive views. No arguments means the current sky; a timed historical moment uses local date, clock time and IANA time zone. Timed local chart views also use latitude and longitude. No birth time means no precise ascendant.
- `get_life_periods`: Nine Vimshottari dasha periods with nine sub-periods each, calculated from the sidereal Moon. Requires birth date, actual local clock time and IANA time zone; optional sidereal convention and period-year length. Returns dates, not predictions.
- `get_positions`: Apparent positions and daily speeds for the Sun, Moon, planets and lunar nodes at one UT1 instant or an evenly spaced series; tropical by default, with sidereal, origin and coordinate options. Limit: 200 body-time combinations.
- `get_chart_angles`: Ascendant, midheaven, local sidereal time and whole-sign house cusps for a UT1 instant and geographic coordinates.
- `get_rise_set`: Sun or Moon rise and set in up to 31 consecutive 24-hour windows, from a starting UT1 instant and geographic coordinates; reports if no crossing occurs.
- `find_eclipses`: Global solar and/or lunar eclipse types and times of greatest eclipse within a UT1 date interval of at most ten years. Does not calculate local visibility.
- `get_data_info`: Active planetary kernel, SHA-256, coverage, conventions and server version. No arguments required.

The additional `get_sky_window` helper is marked app-only by the live server metadata. It supplies sampled sidereal motion for the embedded wheel, rather than a model-facing tool.

## Is an astrology reading a scientific prediction?

No. Astronomical coordinates describe where the bodies were or will be under specified models; astrology is a set of interpretive traditions and its predictive assertions are not established by the numerical ephemeris checks. The accuracy results are not evidence that a chart predicts personal outcomes.

## What if the birth time is unknown?

A date alone does not establish a precise ascendant or house layout. Planet positions can also change across a date; the Moon or another body may cross a sign or nakshatra boundary. Location and time zone matter for a timed chart. Date-only information supports a less specific description, not a fabricated birth time.

## Optional reading skills

The [skill collection](https://nirayana.org/skills/) contains six opt-in Markdown guides for preferred depth and question type. These are versioned starter drafts, not model instructions or personal profiles, and can be read without a script or account.

## Where are the examples and source?

Nirayana originated as the calculation engine behind Astral Journey and was open-sourced for other builders; Your Sky uses that engine for sharing moments. [Project origin story](https://sidc.ai/crucible/).

- [Human site](https://nirayana.org/): interactive demonstration and developer setup.
- [Playground](https://nirayana.org/playground/): a date, time and place picker, computed in the browser.
- [Astral Journey](https://astral.sidc.ai/): an example using Nirayana-powered AstralEngine for birth charts and traditional life periods.
- [Your Sky](https://sky.sidc.ai/): a shareable sky wheel.
- [Public source repository](https://github.com/nirayana/nirayana) · [Issues](https://github.com/nirayana/nirayana/issues)
- [MIT code licence](https://github.com/nirayana/nirayana/blob/1.2.1/LICENSE) · [Third-party attribution](https://github.com/nirayana/nirayana/blob/1.2.1/NOTICE)

Nirayana code is MIT-licensed. ERFA and its TypeScript translation retain BSD-3-Clause terms; attributed historical number tables retain CC BY 4.0. Source and registry names identify data, comparisons and distributions, not endorsements.
