/*
 * WhatsApp click-to-chat button. No dependencies.
 * Usage:
 *   <script src="wa-button.js" data-phone="919999999999" defer></script>
 * Options: data-message, data-label, data-side="left"
 * {title} and {url} in the message are replaced with the current page's values.
 */
(function () {
  'use strict';

  function buildLink(phone, message) {
    var digits = String(phone || '').replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15 || digits.charAt(0) === '0') return null;
    return 'https://wa.me/' + digits + (message ? '?text=' + encodeURIComponent(message) : '');
  }

  var script = document.currentScript;
  if (!script) return;

  var options = script.dataset;
  var message = (options.message || 'Hi, I have a question about: {title}')
    .split('{title}').join(document.title)
    .split('{url}').join(location.href);
  var href = buildLink(options.phone, message);

  if (!href) {
    console.error('wa-button: data-phone must include the country code, for example 919999999999');
    return;
  }

  var label = options.label || 'Chat on WhatsApp';
  var link = document.createElement('a');
  link.className = 'wa-button' + (options.side === 'left' ? ' wa-button--left' : '');
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = label;

  link.addEventListener('click', function () {
    // Sends an event only if Google Analytics (gtag) is already on the page.
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'whatsapp_click', { page_title: document.title });
    }
  });

  document.body.appendChild(link);
})();
