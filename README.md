# Understand Math — Conceptual learning update

Open Understand_Math.html after extracting the entire ZIP. Keep conceptual.js and conceptual.css alongside it. No installation, CDN, or backend is required. All pre-existing lesson content and the original backup remain included.

## Changes
- All 80 existing lessons now open with a topic-specific bilingual discovery question, a prediction field, a revealable explanation, and a transfer challenge with a reasoning field.
- Ten new interactive SVG experiments: fractions, linear equations, domain and range, logarithms, derivatives, eigenvectors, cooling, statistical spread, signed integration and complex-number rotation. These include worked transfer explanations.
- New CSS and activities are modular, use no added dependencies, and render only the active lesson. No continuous animation loops were added.
- Clarified the rational-number definition and positive-integer scope of the binomial power-rule derivation in the original lessons.
- The existing website layout, lesson catalog, previous diagrams, quizzes, themes, resources and language switching are retained.

## Editing
The original lessons are defined in Understand_Math.html. In conceptual.js, concept(...) adds bilingual questions, explanations and transfer challenges by lesson slug; CEX configures the interactive experiments; TRANSFER_SOLUTIONS contains optional worked transfer answers. Styles are in conceptual.css. Prediction/transfer answers and slider state are stored in memory for the current session only.

## Validation and limitations
JavaScript syntax checked with Node. Chromium/Playwright tested a locally injected copy of the HTML and supporting code (direct file/localhost navigation was blocked by the environment), rendering every lesson in English and Arabic, checking the presence of all 80 discovery sections, adjusting all 10 new explorers and switching to RTL. No page errors reported in these tests. Full browser/device regression, external links, all existing interactive components, accessibility and independent mathematical review have not been exhaustively tested. The new activities are a first improvement pass, not a complete rewrite of every lesson; 70 new discovery sections do not have a new dedicated explorer. Free-text responses are not automatically graded. The website still has no production accounts, database or authoring workflow. Math rendering and the original application remain as before; a comprehensive architecture migration is a separate project.

## Practical-first revision
Open Understand_Math.html with all sibling files retained. The new practical.js and practical.css add four bilingual mapping examples, an editable favourite-colours relation, and two interactive ladder illustrations (length and complementary angles). The existing discovery section now follows the original lesson blocks instead of preceding them. Other lesson explanations remain substantially unchanged; further topic-by-topic illustration and rewriting are still needed. No account backend is included in this archive.
