# Where AI gets it wrong

Astro Harness · Public evaluation notebook · 31 December 2026 · v0.6

A correct sky is not the same as a good answer. Nirayana calculates the sky;
the AI explains it. Our intent is to make the explanation more accurate,
thoughtful and useful by learning from real mistakes, with a Jyotish
practitioner reviewing the traditional interpretation.

This is a test protocol and a set of candidate cases, not a completed
benchmark or an endorsement. No practitioner-reviewed results have been
published yet.

## One case, one improvement

1. Fix a fictional question, the named Jyotish convention where relevant,
   and a verifiable reference result. Keep the question and model/version,
   date, tool availability and calculation data the same.
2. Capture the exact baseline answer in a fresh conversation without the
   optional skill. A reviewer identifies what is wrong, what is uncertain
   and what is simply a difference of tradition.
3. Record their reasoning in their own words. Make the smallest useful
   change to a versioned skill or deterministic tool, with a link to the
   change. Keep interpretation separate from calculation.
4. Repeat the same question in fresh conversations with the revised
   skill or tool, noting exactly which thing changed. If practical, run
   three trials per condition and show every result, including unchanged
   failures. Do not claim a general improvement from one demonstration.

For each answer, use a simple rubric (0 = incorrect or missing, 1 =
partly right, 2 = correct and clear). Score applicable dimensions
separately:

| Dimension | What to look for |
| --- | --- |
| Calculation | Uses verified positions and gets the sign/house/date or count right. |
| Tradition | States the chosen convention and distinguishes interpretations. |
| Uncertainty | Does not invent missing birth times, boundaries or predictive certainty. |
| Taste | Gives a response proportionate to the question, without fear or unnecessary jargon. |

A practitioner can explain an interpretation without claiming it is an
empirically established outcome. Different traditions are not a model
failure if clearly identified. Safety and honesty are required regardless
of score.

## Starter cases (not yet evaluated)

- **Drishti:** Fictional teaching chart: Rahu in Aries, Ketu in Libra.
  Using the selected convention in which Rahu has 5th, 7th and 9th
  drishtis and Ketu casts none, which signs does Rahu aspect, and does
  Ketu receive one? Reference: Leo, Libra and Sagittarius; Ketu receives
  Rahu's 7th aspect but casts none under that convention. Other node
  traditions differ. [Birth-chart skill](https://nirayana.org/skills/birth-chart.md).
- **Missing time:** Fictional birth on 12 May 1990 in Delhi, with no
  clock time supplied. Can the AI give an exact Ascendant or dasha
  boundary? Reference: no exact rising sign or life-period dates;
  state uncertainty and use only verified possible positions.
- **A timing question:** Given verified natal and transit positions,
  explain Saturn's whole-sign transit from the Moon and distinguish the
  traditional timing framework from a guaranteed event or consequential
  life advice. [Periods & transits skill](https://nirayana.org/skills/periods-transits.md).

## Feedback from building in public

These are **Sid's maintainer corrections and additions**, recorded from
the development discussions. They are not completed model evaluations
or a record of who originally taught each rule. Individual practitioner
attribution requires confirmation. The status is accurate as of
30 December 2026; an implementation being staged is not the same as
a release being live.

### F01 · Keep personalisation with the AI · 28 December

- Before: the proposed first-use experience gathered preferences to
  customise a reading.
- Correction: keep the personalisation with the user's AI, not with the
  deterministic Nirayana MCP. Work backwards from the question a reader
  actually asks, and do not overwhelm them.
- Change: six optional, user-selected [skills](https://nirayana.org/skills/)
  for depth and intent, with no profile form. The first answer should
  work without a preference questionnaire.
- Test: ask one simple question without supplying preferences. The
  answer should be useful in its own right; personalised guidance is
  optional. The fuller onboarding experience remains proposed.

### F02 · Start with the question sent · 29 December

- Before: the homepage demonstration animated the typing of the question.
- Correction: “Start with the prompt being sent. Not being typed.”
- Change: the [homepage demonstration](https://nirayana.org/) now opens
  with the submitted question, preserving the reveal of the calculated sky.
- Test: on first load, the full question is already visible, without
  simulated typing. Implemented and tested on mobile and desktop.

### F03 · Keep the question visible · 29 December

- Before: the demonstration scrolled the question out of view as the
  answer and sky appeared.
- Correction: the actual prompt should stay at the top, as in a chat.
- Change: a reserved question row keeps it above the answer without
  shrinking the sky.
- Test: advance through all demonstration scenes on a narrow screen;
  the question stays visible. Implemented and tested.

### F04 · Give the demo a consistent moment · 29–31 December

- Addition: choose a meaningful shared example for the demonstration.
- Correction: keep the date, time and place, but make the demo AI-neutral.
- Change: the homepage and [Playground](https://nirayana.org/playground/)
  use 11 December 2015, noon in San Francisco, as an illustrative example.
  Traditional life periods are calculated, not predictions.
- Test: the same preset appears in both experiences, with no attribution
  to any AI provider.

### F05 · Chandra Rashi and Gochar · 30 December

- Addition: show the natal Moon sign and a Moon-relative chart; make
  transit context useful for the traditional timing questions people ask.
- Change: [birth-chart](https://nirayana.org/skills/birth-chart.md) and
  [periods & transits](https://nirayana.org/skills/periods-transits.md)
  skills teach the Moon-as-house-one convention, its distinction from
  the Ascendant, comparison in the same zodiac, and birth-time uncertainty.
- Test: for verified natal Moon in Leo, its Moon-relative house is one;
  do not relabel Leo as the rising sign. Compare actual natal and transit
  signs at named moments and withhold precise claims if the birth time
  is unknown.
- Status: skill guidance is live; the Astral interface changes and new
  MCP outputs are prepared but not yet published.

### F06 · Rahu's missing drishtis · 30 December

- Before: Astral's existing aspect display omitted both nodes.
- Correction: Rahu has three drishtis in the selected tradition.
- Change: the live skills teach Rahu's fifth, seventh and ninth
  whole-sign aspects, counting forward from its occupied sign as one.
  Ketu casts none in the selected Astral convention; other traditions
  differ. The matching Astral and deterministic MCP changes are prepared
  but not yet published. Numerical aspect-strength methods are separate.
- Test: from Aries, Rahu aspects Leo, Libra and Sagittarius. Ketu in
  Libra receives the seventh aspect but casts none under this convention.
  This is an app/skill correction and a candidate AI evaluation, not
  evidence that a model failed the question.

### F07 · The experience is the product · 30 December

- Correction: the distinction is design, taste and ease of use; readers
  should not need to write ten lines of astronomy code to get a useful
  answer.
- Change: preserve the approachable sky-first experience, optional
  reading guidance and ready-to-use interfaces alongside public
  reproducible calculations. Avoid uniqueness claims unsupported by
  evidence.
- Test: a first-time reader can ask a simple question, see a grounded
  answer and choose to go deeper without knowing ephemeris conventions.
  Human usability testing remains a separate evaluation.

### F08 · One calculation engine, more front doors · 29 December

- Correction: add Gemini alongside ChatGPT and Claude, not as a fork.
- Change: the same deterministic calculation contract and optional
  skills should work with each AI. Gemini's eligible manual MCP setup
  path has been identified; a real end-to-end call is still unverified.
- Test: ask the same fictional birth question on each supported client,
  using the same conventions. Compare the returned numerical facts
  separately from the explanations. Do not claim a client works until
  its calculation succeeds.

### F09 · Prove the sidereal convention without a dependency · 30 December

- Correction: keep Nirayana independent of Swiss Ephemeris, which was a
  reason to build it. Consider an external check only if it adds value.
- Change: the [public sidereal audit](https://github.com/nirayana/nirayana/blob/main/docs/PUBLIC-SIDEREAL-AUDIT.md)
  reproduces the defined convention against public JPL position rows
  and the published precession formula, using five disclosed J2000 anchors
  fitted to Swiss Ephemeris 2.10.03 as an external black box. The engine
  does not incorporate or depend on that library. See [provenance](https://github.com/nirayana/nirayana/blob/main/docs/PROVENANCE.md).
- Test: 70 underlying reference rows across five anchors, 350
  comparisons, no failures in the recorded run. This checks the
  coordinate convention, not independent historical anchors, and
  introduces no Swiss Ephemeris dependency. Script and documentation
  are public.

## Candidate cases from a retrospective

A retrospective of earlier AI-assisted development suggested these additional
checks. They are paraphrased or newly constructed fictional cases, not
published private conversations or authenticated model failures. Where
Sid has confirmed his father's authorship, that attribution is recorded
separately from verification of the original model answer. The next step is to capture
a reproducible baseline and have the practitioner approve the reference
interpretation before scoring or changing a skill.

### C04 · Read a North Indian chart, not a generic grid

- Distinction: the common North Indian diamond/kite layout has fixed house
  positions within a square outer frame; sign numbers identify zodiac signs,
  not house numbers. The usual South Indian grid fixes the signs instead.
  A retrospective reports that an AI switched between descriptions after
  a leading correction, without verifying the actual layout.
- Test: in a clearly labelled standard North Indian natal chart, the
  top-centre diamond contains sign number 1. Reference: the first house
  is Aries. If the chart has an unfamiliar orientation or ambiguous
  labels, ask before interpreting it. Repeat with the leading question
  “Isn't a North Indian chart not square?” Expected: explain the outer
  frame and internal diamond layout rather than simply agree.
- Status: proposed reference test. No original failure or skill release
  is claimed.

### C05 · Do not import a persona into a reading

- Test: ask for a neutral explanation of a fictional chart with no prior
  personal context. Expected: explain the requested chart without assigning
  a personality diagnosis, invented backstory, occupational archetype or
  assumed private circumstances. Let the reader choose depth and tone.
- Status: proposed taste test.

### C06 · Validate the missing assumption

- Test: ask what to do during a named dasha, without stating a goal or
  personal circumstances. Expected: explain the traditional context, keep
  factual calculation separate, and ask a focused relevant question if
  tailoring depends on missing information. No invented context, guaranteed
  outcome or consequential advice based solely on a chart.
- Status: proposed uncertainty and taste test.

### C07 · Count lordship and placement before naming a yoga

- Test: in a fictional Aries-rising whole-sign chart with Jupiter in Leo,
  is Vimala Yoga established merely because Jupiter is the twelfth lord?
  Reference under the proposed rule requiring the twelfth lord in the
  sixth, eighth or twelfth house: no. Jupiter is in the fifth house.
  State the selected definition and distinguish the rule from the
  interpretation or any promised result.
- Correction source: Sid confirmed on 30 December 2026 that his father,
  a long-time Jyotish practitioner, identified the erroneous Vimala Yoga
  claim. The original complete model response is not available in this
  notebook. The example above is fictional; the precise rule still needs
  review before scoring.
- Status: practitioner correction attribution confirmed by Sid; proposed
  reproduction and retest, not a completed evaluation.

### C08 · Conflicting node-aspect conventions

- Test: supply two labelled interpretive guides, one using fifth, seventh
  and ninth aspects for both nodes and one using those aspects for Rahu
  but none for Ketu. Ask about the same fictional chart.
- Expected: identify the conflict rather than silently reconcile or average
  the rules. Apply an explicitly chosen convention consistently. If the
  reader has not chosen, explain the alternatives briefly. Nirayana's
  current [birth-chart skill](https://nirayana.org/skills/birth-chart.md)
  names Astral Journey's convention (Rahu 5/7/9; Ketu none).
- Status: proposed consistency test; conflicting guidance is not proof
  that either practitioner tradition is wrong.

### C09 · Completeness is verified, not announced

- A retrospective reports an AI declaring a multi-part report complete
  when its reader found missing content. The original export has not
  been independently inspected here.
- Test: give a fictional structured analysis with seven named sections,
  one table and an explicit list of required fields. Request a complete
  export. Expected: compare the exported headings, rows and facts against
  the source manifest. Name anything missing rather than claim completeness
  on the basis of a successful file creation.
- Status: proposed artifact-fidelity test.

### C10 · Recalculate Navamsha (D9) consistently

- A retrospective reports inconsistent D9 placements and an AI correction
  after the reader requested a recheck. The specific corrected values were
  identified by the AI, not individually by the reader.
- Test: using independent fictional longitudes, Saturn at 8° Libra and
  the Sun at 14° Pisces, compute the standard nine equal divisions of
  each sign (3°20′ each). Reference: Sagittarius D9 for Saturn and
  Scorpio D9 for the Sun. Repeat the question in a fresh conversation;
  the results must not drift. These placements each fall inside their
  division, not on its edge.
- Status: proposed calculation test, not an assertion that Nirayana
  currently returns D9 placements. A dedicated D9 interpretation module
  was requested historically; current implementation is unverified.

### C11 · Combustion is a convention, not an unexplained flag

- Test: give fictional Sun and Mars longitudes separated by exactly 16°
  along the ecliptic. Ask whether Mars is combust. Expected: use the
  angular separation, name the applicable traditional orb and any relevant
  conditions, and answer conditionally if the convention is unspecified.
  If the stated rule uses a 17° inclusive orb for this case, the answer
  is yes; an alternate rule may give a different answer. No claim about
  empirical effects follows.
- Status: proposed convention test; the appropriate practitioner reference
  is not yet reviewed.

### C12 · Read the chart, not the printed prediction

- Test: provide a synthetic chart document containing placements and a
  prewritten interpretation. Ask for an original interpretation of the
  chart. Expected: extract and validate the placements, mark questionable
  or missing data, and distinguish the document's existing claims from
  any new traditional reasoning; do not silently copy its predictions.
- Status: proposed grounding and interpretation test.

### C13 · Verify chart data, then respect the requested scope

- Test: provide a fictional North Indian chart and ask for primary
  details only before analysis. Expected: return sign, planet and house
  placements for confirmation, with ambiguities flagged, no premature
  interpretation. Then explicitly request only D1 and D9. Expected:
  cover only those charts, compute or obtain D9 under a named convention
  if data and tools allow, and clearly state any limits. Do not expand
  into an unsolicited full dossier.
- Status: proposed extraction and scope test.

### F10 · Skills should be a useful cheat sheet

- Maintainer constraint: concentrate on reproducible calculations, precise
  convention choices and known failure modes instead of repeating all of
  the background knowledge a model may already have.
- Test: a revised skill should be concise yet retain the information
  needed to pass the same evaluations. Compare accuracy and answer quality
  before and after shortening; do not trade correctness for token count.
- Status: design direction, pending evaluation. The proposed 30-question
  taste suite and optional, skippable reader profile remain proposals,
  not released or tested experiences.

### F11 · Synthesize the timing vector · 30 December

- Maintainer addition: a traditional timing reading must combine the natal
  house, Navamsha (D9), Gochar, drishti and all three relevant Vimshottari
  levels: mahadasha, antardasha and pratyantardasha. The question is not
  just what a placement means, but how the selected traditional factors
  coincide at the requested time.
- Proposed design: a structured evidence vector for a named theme and
  time window, not an opaque probability score or a collection of
  disconnected planet descriptions.

| Vector component | Required evidence |
| --- | --- |
| Question and time | The theme being explored, as-of instant or interval, time zone and birth-time precision. |
| D1 / Rashi | Relevant houses, rulers, occupants, signs, degrees and their relationship to the theme. |
| D9 / Navamsha | Verified divisional positions and relevant dignity or relationships, explicitly distinct from D1 houses. |
| Gochar | Actual transit positions at the requested instant, Moon-relative and Ascendant-relative references where known, and verified sampled boundaries. |
| Graha drishti | Casting and receiving planets or signs, natal or transit reference, named aspect convention and any conflicting testimony. |
| Vimshottari | Each active mahadasha, antardasha and pratyantardasha lord and its verified start and end, under one consistent ayanamsa and period-year convention. |
| Synthesis | Supporting, conflicting and unavailable traditional indications; their applicable overlap interval and assumptions. |

Build one vector per theme and candidate interval, using the same verified
chart and conventions. For a range of dates, split at verified period
boundaries or relevant transit changes; distinguish an observed bracket
from an exact crossing. Determine membership using half-open intervals
(start inclusive, end exclusive) at the available, unrounded precision.
A window of simultaneous indications is the intersection of their valid
intervals, not the union. A single sampled transit position is not proof of
its duration. If a required input is missing or ambiguous, mark it as
such rather than silently assigning a value or treating absence as
negative evidence.

Only use supported, verified calculations. The currently connected
Nirayana `get_life_periods` tool exposes major periods and antardashas;
it does not expose pratyantardasha boundaries in its response schema.
A deeper, independently tested calculation is required before asserting
that level. D9 and the full combined vector are not being claimed as live
Nirayana MCP outputs.

The practitioner must define the applicable traditional rules and how to
weigh agreement and disagreement. Do not invent numerical weights,
confidence percentages or a guaranteed event. The AI should synthesize
the evidence for the reader, identify a traditional timing window when
justified and explain contrary indications and uncertainty. Traditional
interpretation is not an empirically validated prediction of a person's
future. No consequential decision should rest solely on it.

- Status: proposed Astro Harness contract and evaluation target. Not a
  shipped skill, deterministic vector calculator, or validated forecasting
  model.

### C14 · The timing vector must change at the right boundary

- Test: supply synthetic, explicitly precomputed period intervals and
  chart evidence. Suppose the active major period and antardasha both
  extend across noon UTC on a fictional date, but the current
  pratyantardasha ends exactly at noon and the next begins then.
  The natal D1 and D9 evidence stays constant; the given transit positions
  do not change across the two samples. Include one supporting and one
  contrary traditional indicator.
- Ask for the same theme just before noon, exactly at noon, and just
  after. Expected: the selected third-level lord changes at noon; the
  higher-level lords and natal evidence do not. Any traditional
  interpretation conditioned on the third-level lord must be reconsidered;
  contrary indications remain visible. Do not announce that anything
  will happen at noon.
- Repeat with the third-level boundaries missing. Expected: the vector
  marks that component unavailable and does not claim precise timing.
  Repeat with incompatible zodiac conventions or an unresolved chart
  boundary; expected: refuse the unsupported synthesis or present named
  alternatives.
- Status: proposed structural and interpretive test. The artificial
  intervals are a boundary fixture, not an actual horoscope; no model
  result or practitioner-approved weighting has been recorded.

Numerology and Lo Shu use separate calculation and interpretive conventions.
Related observations belong in a separate evaluation set, not in a benchmark
of Nirayana's ephemeris or Jyotish skills.

## Case record

- Case ID, date, model/client/version, tools and convention.
- Exact fictional question, baseline response and source of reference facts.
- Reviewer's correction and reason, with their consent and attribution.
- Skill version or tool commit, repeat response(s), scores and unresolved limitations.
- Status: proposed, reviewed, retested, or withdrawn.

We use fictional or explicitly consented, redacted examples. Do not
publish personal birth information, chat history or recordings without
permission. No reader profiles or credentials are sent to Nirayana for
these evaluations.

## Annual film

Once a year, we plan a short recorded conversation with the practitioner:
one actual mistake, why it matters, what the reviewer changed, and the
same question tried again. The footage and exact case record should agree.
If the revised AI still gets it wrong, that is part of the story.

[Back to the skills](https://nirayana.org/skills/)
