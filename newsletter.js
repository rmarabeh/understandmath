/*
  Newsletter sign-up on the home page. The email service hosts the form, stores the addresses
  and sends the messages. Paste the address of each language's form here, for example
  ar: 'https://….sibforms.com/serve/…'. The box shows only in languages that have a form.
*/
const NEWSLETTER_FORMS = { en: '', ar: '', es: '', fr: '' };

function renderNewsletter() {
  const url = NEWSLETTER_FORMS[language];
  $('newsletter').hidden = !url;
  const host = $('newsletter-form');
  if (host.firstChild?.getAttribute('src') !== (url || undefined)) host.replaceChildren();
  if (!url) return;
  if (!host.firstChild) {
    const frame = document.createElement('iframe');
    frame.loading = 'lazy';
    frame.src = url;
    host.append(frame);
  }
  host.firstChild.title = t('newsletter.title');
}
