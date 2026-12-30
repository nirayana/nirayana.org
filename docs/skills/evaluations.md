# Where AI gets it wrong

Astro Harness · Public evaluation notebook · 30 December 2026 · v0.1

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
