# [Forge Name] — Staphorst Historical Forge

Static website for a historical blacksmith and bowyer in Staphorst, the Netherlands.
Plain HTML, CSS and vanilla JavaScript — **no build step, no framework, no server**.
Drop the files on GitHub Pages (or any static host) and it works.

**No cookies, no tracking, no analytics.** The only thing stored in the browser is
the chosen language (`localStorage` key `forge-lang`), a functional preference.

---

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, four categories, the five commissioning steps |
| `products.html` | Craft, indicative prices, lead times, film & fantasy policy |
| `forge.html` | The workshop — placeholder structure for photos and video |
| `warranty-care.html` | Warranty, maintenance guidelines, repair service |
| `legal-safety.html` | 18+ verification, no-refund rule, import law, shipping |
| `inquire.html` | Commission inquiry form + WhatsApp route |
| `styles.css` | All styling; design tokens are the custom properties at the top |
| `i18n.js` | EN/NL dictionary, language switcher, mobile navigation |
| `form.js` | Inquiry form handling (email, no third party) |
| `CNAME` | Custom domain for GitHub Pages |

---

## What to replace before going live

Everything below is a deliberately searchable placeholder — grep for it.

### 1. Brand name — `[Forge Name]`

Appears in the header, the footer, and the page titles.

```bash
grep -rn "\[Forge Name\]" .
```

Replace in all `*.html` files (header `.brand-name`) and in `i18n.js`
(`common.footer` and every `meta.*.title` key, in both `en` and `nl`).

### 2. Contact email — `YOUR_EMAIL@example.com`

```bash
grep -rn "YOUR_EMAIL@example.com" .
```

- `form.js` → `CONTACT_EMAIL` (**the one that matters** — it also rewrites the
  mailto links on the inquiry page at load time)
- `inquire.html` → the "Prefer plain email?" block
- `warranty-care.html` → "Send photos by email"

### 3. WhatsApp number — `https://wa.me/31600000000`

```bash
grep -rn "wa.me/31600000000" .
```

In `inquire.html` and `warranty-care.html`. Format: country code without `+`
or spaces, e.g. `31612345678`.

### 4. Waitlist indicator

In `i18n.js`, keys `products.waitlist.text` (EN **and** NL). This is the one
line meant to be edited regularly:

```js
"products.waitlist.text": "Current waitlist indication: 4–6 weeks before new commission slots open.",
```

### 5. Indicative prices and lead times

Also in `i18n.js`, both languages:

| Key | Value |
| --- | --- |
| `products.bows.price` / `products.bows.lead` | From €280 / 8–14 weeks |
| `products.shields.price` / `products.shields.lead` | From €220 / 6–10 weeks |
| `products.spears.price` / `products.spears.lead` | From €160 / 4–8 weeks |
| `products.swords.price` / `products.swords.lead` | From €650 / 12–20 weeks |

Changing a price means changing it in `en` **and** in `nl`.

### 6. Photo and video slots

Every placeholder is a `<div class="media-ph">`. Replace the whole element:

```html
<!-- before -->
<div class="media-ph is-wide" data-i18n="forge.photo">[Photo / Video placeholder — coming soon]</div>

<!-- after -->
<img src="images/anvil.jpg" alt="The anvil and forge in the Staphorst workshop" loading="lazy">
```

- `products.html` — one slot per product block (4 total)
- `forge.html` — one slot per section (4 total), wide 16:9 frames

Put image files in an `images/` folder next to the HTML and use relative paths.
Always write a real `alt` text.

### 7. Domain

`CNAME` currently contains the domain this repository was set up with. Change it
to the forge's domain, then point the DNS at GitHub Pages and enable
*Settings → Pages → Custom domain* with *Enforce HTTPS*.

---

## How the inquiry form works

There is no form service and no backend. On submit:

1. the browser validates the required fields and both mandatory checkboxes;
2. the visitor's own email program opens with the inquiry filled in;
3. a copy-and-paste fallback appears below the form, because some browsers and
   webmail setups ignore `mailto:` links.

Nothing is stored on the website and no data passes through a third party.

**Want a hosted form service after all?** Open `form.js` and fill in one line:

```js
var POST_ENDPOINT = "https://example-form-service.test/f/abc123";
```

With a value there, the form posts to that endpoint the normal way and the
mailto path is skipped. Note that this sends visitor data to that provider, so
add a privacy statement to the site if you do.

---

## Language switching

`i18n.js` holds one flat dictionary with an `en` and an `nl` section. Markup:

| Attribute | Effect |
| --- | --- |
| `data-i18n="key"` | replaces the element's text |
| `data-i18n-html="key"` | replaces the HTML (for `<strong>` inside a sentence) |
| `data-i18n-attr="attr:key"` | sets an attribute; several pairs split by `;` |

English is the default. To add a string: add the key to **both** `en` and `nl`,
then reference it from the HTML. To add a third language, add a section to
`DICT`, extend `SUPPORTED`, and add a button to the `.lang-switch` block in each
page header.

---

## Design tokens

All colour, type and spacing values sit at the top of `styles.css` under
`:root`. Change them there, not in the rules below.

```css
--bg: #111110;          /* page background       */
--bg-raised: #181816;   /* panels, inputs        */
--ink: #F2EFE9;         /* body text             */
--ink-muted: #A39E93;   /* secondary text        */
--accent: #B87333;      /* forged copper         */
--accent-soft: #C48A47; /* brass, links          */
```

Fonts are loaded from Google Fonts. That sends the visitor's IP address to
Google, which sits awkwardly next to the no-tracking stance. To avoid it,
download *Cormorant Garamond* and *Inter*, put the `.woff2` files in a `fonts/`
folder, replace the `<link rel="stylesheet" href="https://fonts.googleapis.com/…">`
lines with a local stylesheet, and declare them with `@font-face`.

---

## Local preview

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening the files directly with `file://`
also works, apart from the `mailto:` fallback behaviour in some browsers.

---

## Deploying to GitHub Pages

1. Push to the default branch.
2. *Settings → Pages* → Source: *Deploy from a branch* → branch `main`, folder `/ (root)`.
3. Keep `CNAME` in the repository root if a custom domain is used.

No workflow or build step is needed; the files are served as they are.
