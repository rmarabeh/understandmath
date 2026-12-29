# Understand Math · افهم الرياضيات · Entiende las Matemáticas · Comprendre les Mathématiques

An interactive mathematics site with 104 lessons in English, Arabic, Spanish and French. Open `Understand_Math.html` with its sibling JavaScript and CSS files to use the site locally. The interactive site works without a server. Browser storage keeps quiz results, completed lessons, and written responses on the current device.

## Edit a lesson

Each file in `lessons/` holds one lesson. Edit the `en`, `ar`, `es` and `fr` versions together. The build stops if one is missing. The `blocks` list controls what students see and in what order. In text, use dollar signs around mathematics, `[[a|b]]` for a fraction within mathematics, and paired asterisks for bold. Keep source references in the lesson file. The site collects them in one references catalogue.

For a new lesson, add its slug to `lessons/order.json`. Give it a level and topic and list any prerequisites by their lesson slugs. Run `npm run build` and commit the updated `lesson-data.js` bundle with the edited lesson files. The bundle lets the interactive site open from disk.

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

The catalogue labels lessons with a short structure so a teacher can identify them. The pathways show prerequisites and recommended sequences across topics.

## Web build

Run `npm run build` and publish the contents of `dist/` on a static host. The build includes the original entry point plus `index.html`, a lesson index, and full lesson pages at `en/lessons/<slug>.html`, `ar/lessons/<slug>.html`, `es/lessons/<slug>.html` and `fr/lessons/<slug>.html`. Each page has its own title and an introduction readable without JavaScript. Set `SITE_URL` to the public base URL when building the sitemap and absolute sharing image URLs.

Cloudflare Workers publishes the site with `npm run build` followed by `npx wrangler deploy`. `wrangler.jsonc` tells it to serve `dist/`. The `name` in that file must match the Worker's name in the Cloudflare dashboard.

## Checks

Run `npm ci`, then `npx playwright install chromium` and `npm test`. The suite checks the generated lesson bundle, renders every lesson at desktop and phone widths in all four languages, validates answer records and internal lesson links, and exercises progress, quiz feedback and direct pages in Chromium.

Run `npm run check:links` with curl installed to check external URLs. A timeout, login challenge or rate-limit response needs a follow-up check.

## Shared visit count and feedback

The suggestion box sends feedback directly to the configured inbox through Google Apps Script. To enable the form and shared visit count:

1. Create a [Google Apps Script project](https://script.google.com/) and copy in `apps-script/Code.gs`.
2. In **Project Settings → Script properties**, set `FEEDBACK_RECIPIENT` to the receiving inbox.
3. Choose **Deploy → New deployment → Web app**. Select **Execute as → Me** and **Who has access → Anyone**. Approve the permission to send mail from the deployment account.
4. Set `FEEDBACK_ENDPOINT` to the deployment URL ending in `/exec` when running the build. For a standalone HTML copy, set the same URL as `data-endpoint` on `#site-services`.
5. On the live HTTPS site, visit from a new tab to verify the count and send a test message to confirm receipt.

The shared count measures visits, typically one per tab session. Feedback is sent as plain text with an optional reply-to address. The script caps submissions at 30 emails per UTC day.

## Latest updates and newsletter

The home page lists the five newest entries in `site-updates.js`. Add an entry at the top, in every language, when something new is published.

Visitors can leave an email address in the box beside the list. [Netlify Forms](https://docs.netlify.com/manage/forms/setup/) collects the addresses. The box stays hidden until this is switched on:

1. In the Netlify project, open **Forms** and select **Enable form detection**.
2. Deploy the site again.
3. Subscribe with your own address and confirm that it appears under **Forms → newsletter**.

The site only collects addresses. To send a newsletter, select **Download as CSV** and import the list into an email service. Delete an address from the list when its owner asks.
