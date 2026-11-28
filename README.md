# attorneyinlaw

Static website for a law firm ("ЮРИСТ"). Plain HTML and CSS, no build step, ready for GitHub Pages.

## Pages
- `index.html` — home, big "call now" hero
- `practice.html` — practice areas
- `about.html` — about the attorney
- `testimonials.html` — client reviews
- `contact.html` — phone, contact form, map

## Before going live
Everything that still needs real information is wrapped in `<span class="ph">` and shows up
with a dashed red outline. Find them all with:

    grep -n 'class="ph"' *.html

Also:
- **Phone** `8 (918) 416-49-51` was read off the office photo; confirm it (search `7918416xxxx`).
- **Testimonials** are samples. Replace with real reviews (with the clients' consent) or remove.
- **Contact form**: GitHub Pages can't receive forms. Create a form at formspree.io (or similar)
  and put its address in the form's `action` in `contact.html`.
- **Map**: paste a Yandex Maps or OpenStreetMap embed into the marked block in `contact.html`.
- **Privacy policy**: Russian law (152-FZ) expects a personal data policy when collecting contacts.

## Theme
Loud late-night TV lawyer ad: yellow, red and black, starbursts, ticker, and an original mascot
(a winking fox in a yellow suit, `img/mascot.svg`). Colours are CSS variables at the top of
`css/style.css`.

## Publish on GitHub Pages
Settings → Pages → Deploy from a branch → `main` / root.
