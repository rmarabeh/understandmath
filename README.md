# Understand Math · افهم الرياضيات · Entiende las Matemáticas · Comprendre les Mathématiques

An interactive mathematics site with 104 lessons in English, Arabic, Spanish and French. Open `Understand_Math.html` with its sibling JavaScript and CSS files to use the site locally. The interactive site works without a server. Browser storage keeps completed lessons and settings on the current device.

## Edit a lesson

Each file in `lessons/` holds one lesson. Edit the `en`, `ar`, `es` and `fr` versions together. The build stops if one is missing. The `blocks` list controls what students see and in what order. In text, use dollar signs around mathematics, `[[a|b]]` for a fraction within mathematics, and paired asterisks for bold. Keep source references in the lesson file. The site collects them in one references catalogue.

Lesson and topic pages explain the concept and leave out questions, worked examples and common mistakes. Those blocks stay in the lesson files. To show them again, set `SHOW_QUESTIONS`, `SHOW_WORKED_EXAMPLES` or `SHOW_MISTAKES` to `true` in `Understand_Math.html`. The first section of a lesson is open. Each later heading, example and application is a title that opens when pressed. Add `"explains": true` to an example or picture that the explanation needs, and it is always shown. Use `"explains": "section"` to keep it inside its own section. Put the everyday uses in `apply` in order, starting with the one that shows the idea most directly, and write each one as a short, concrete situation. An entry in `apply` can also have a `list` of short steps and a `figure`. The page shows the examples and the rest of the explanation first, then the everyday uses, then the history. Show an everyday situation with a drawing of the situation itself, not with icons or bars: draw it in `example-scenes.js` and use it with `"kind": "scene"` and its name in `"scene"`. Add `"still": true` to a picture that does not move. Mark a written question with `"prompt": true`. Add `"ofExample": true` to a paragraph or table that only makes sense with the example above it.

For a new lesson, add its slug to `lessons/order.json`. Draw its definition in `definition-visuals.js`: every lesson shows a small drawing under the definition. Write a `definitionNote` for it: one or two short sentences under the drawing that say how it shows the definition, using the numbers and colours in the drawing. Give it a level and topic and list any prerequisites by their lesson slugs. Run `npm run build` and commit the updated `lesson-data.js` bundle with the edited lesson files. The bundle lets the interactive site open from disk.

### Spanish text

The Spanish version uses neutral international Spanish and addresses the student as *tú*. Write decimals with a point and group five or more digits with a space (`10 000`). Keep `\sin` and `\gcd` in the source: the site shows them as sen and mcd.

### French text

The French version uses neutral standard French and addresses the student as *vous*. Write decimals with a point, as in the other languages, and use typographic apostrophes (’) and « guillemets ». Put a non-breaking space inside guillemets, before `:`, `;`, `?`, `!` and `%`, and between groups of three digits (`10 000`). Keep `\gcd` in the source: the site shows it as pgcd.

### Publication checklist

- State a central question and a plain-language definition.
- Orient the student with a real situation and a diagram where it helps.
- Explain why the method works and include at least two worked examples.
- Include a common mistake, an application, and a concise summary.
- Provide at least three graded checks with explanations, plus an opportunity for written reasoning.
- Verify the English, Arabic, Spanish and French wording, arithmetic, links and phone layout.

The build checks for a model, mistake, application and summary, at least three graded checks, and decimal points in Spanish and French lesson translations. Leave a space after commas used as list separators.

The catalogue labels lessons with a short structure so a teacher can identify them. The direct lesson index groups lessons by level, and the pathways show prerequisites and recommended sequences across topics.

## Web build

Run `npm run build` and publish the contents of `dist/` on a static host. The build includes the original entry point plus `index.html`, a lesson index, and full lesson pages at `en/lessons/<slug>.html`, `ar/lessons/<slug>.html`, `es/lessons/<slug>.html` and `fr/lessons/<slug>.html`. Each page has its own title and an introduction readable without JavaScript. Set `SITE_URL` to the public base URL when building the sitemap and absolute sharing image URLs. The build also writes `version.txt`. A page that was left open compares it with its own version and reloads when the site has changed, unless the reader is writing in a form.

## Checks

Run `npm ci`, then `npx playwright install chromium` and `npm test`. The suite checks the generated lesson bundle, renders every lesson at desktop and phone widths in all four languages, validates answer records and internal lesson links, and exercises progress, opening titles and direct pages in Chromium.

Run `npm run check:links` with curl installed to check external URLs. A timeout, login challenge or rate-limit response needs a follow-up check.

## Shared visit count and feedback

The suggestion box sends feedback directly to the configured inbox through Google Apps Script. To enable the form and shared visit count:

1. Create a [Google Apps Script project](https://script.google.com/) and copy in `apps-script/Code.gs`.
2. In **Project Settings → Script properties**, set `FEEDBACK_RECIPIENT` to the receiving inbox.
3. Choose **Deploy → New deployment → Web app**. Select **Execute as → Me** and **Who has access → Anyone**. Approve the permission to send mail from the deployment account.
4. Set `data-endpoint` on `#site-services` in `Understand_Math.html` to the deployment URL ending in `/exec`. To use a different service for one build, set `FEEDBACK_ENDPOINT` when running it.
5. On the live HTTPS site, visit from a new tab to verify the count and send a test message to confirm receipt.

The shared count measures visits, typically one per tab session. Feedback is sent as plain text with an optional reply-to address. The script caps submissions at 30 emails per UTC day.

## News by email

The home page has a sign-up box that uses the same Google Apps Script service. The site shows the box only when the deployed service supports it, so deploy the current `apps-script/Code.gs` first: paste it over the old code, save, then choose **Deploy → Manage deployments → Edit → New version → Deploy**. This keeps the same address. Creating a new deployment instead would change it. Set `SITE_URL` in the script if the site moves, because links in messages open the site.

Each person gets a message with a confirmation link, and their address is stored only after they confirm. It is stored in the script's properties and deleted when they unsubscribe.

To send news, write it in `NEWS` at the top of the script, run `testNews` to see it yourself, then run `sendNews`. `listSubscribers` shows the list. These run from the script editor and need no new deployment.

A personal Google account can write to [100 people a day](https://developers.google.com/apps-script/guides/services/quotas). `sendNews` stops before that and continues when it is run the next day. Move to an email service such as Brevo when the list grows past a few hundred people.
