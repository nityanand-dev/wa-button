# WhatsApp click-to-chat button

A small floating WhatsApp button for any website. Plain HTML, CSS and JavaScript, with no plugin and no dependencies.

The chat opens with the page title already typed in, so you know which product or service the visitor was looking at.

## Use it

1. Copy `wa-button.css` and `wa-button.js` to your website.
2. Add the stylesheet in `<head>`:

```html
<link rel="stylesheet" href="wa-button.css">
```

3. Add the script with your number. Include the country code, such as 91 for India:

```html
<script src="wa-button.js" data-phone="919999999999" defer></script>
```

Open `index.html` to see it working.

## Options

| Attribute | What it does | Default |
|---|---|---|
| `data-phone` | Your number with country code. Required. | |
| `data-message` | Text typed into the chat. `{title}` and `{url}` are filled in for you. | `Hi, I have a question about: {title}` |
| `data-label` | Text on the button | `Chat on WhatsApp` |
| `data-side` | Set to `left` to move the button | right |

## Without JavaScript

The script only builds a normal link. If you want the same message on every page, use the link directly:

```html
<a class="wa-button" target="_blank" rel="noopener"
   href="https://wa.me/919999999999?text=Hi%2C%20I%20have%20a%20question">Chat on WhatsApp</a>
```

## Good to know

- If Google Analytics (`gtag`) is on your page, each click sends a `whatsapp_click` event.
- On phones, check that the button does not cover a cookie notice or a bottom menu.
- Do not ask visitors to send passwords or card details in chat.

## Author

<img src="images/nityanand.jpg" alt="Nityanand" width="90">

**Nityanand**, web and app developer in Lucknow, founder of [2nd Code](https://2ndcode.com/).
More of my work: [nityanand.dev](https://nityanand.dev/)

This project is not affiliated with WhatsApp or Meta.

## License

[MIT](LICENSE)
