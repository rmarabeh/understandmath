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

## Shared visit count and feedback

The footer can display a shared **visit count** and send feedback directly through
Google Apps Script. Each new tab session normally adds one visit. Reloading and
opening lessons in the same tab do not add more. The count measures visits,
and a person can make several visits. Feedback is emailed as plain text with
an optional reply-to address. The recipient is stored in Google Apps Script.

1. Create a [Google Apps Script project](https://script.google.com/) and copy in the
   contents of `apps-script/Code.gs`.
2. In **Project Settings → Script properties**, set `FEEDBACK_RECIPIENT` to the
   inbox that should receive the messages.
3. Choose **Deploy → New deployment → Web app**. Set **Execute as** to **Me** and
   **Who has access** to **Anyone** so visitors can use the service without signing
   in. Approve the Google permission to send mail from the deployment account.
4. Copy the deployment URL ending in `/exec` into the `data-endpoint` attribute
   on `#site-services` in `Understand_Math.html`. Publish or upload the updated
   HTML with `site-services.js` alongside the other site files.
5. On the live HTTPS site, visit from a new browser tab, verify the count increments
   once, and send a feedback message to check delivery in the recipient inbox.

While the endpoint is unset, the site displays a setup status and keeps the
online form hidden. The count starts at zero when the service is deployed. It is
stored in a script property, and random visit tokens are cached briefly to reduce
duplicate counting from retries. No visitor identifiers or message contents are
stored in script properties. Feedback is capped at 30 emails per UTC day and is
also subject to the Google account’s mail quota.
