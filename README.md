# Talen Workshop - historical forge & bowyer, Staphorst

Static website for a historical blacksmith and bowyer in Staphorst, the Netherlands.
Plain HTML, CSS and vanilla JavaScript - **no build step, no framework, no server**.
Drop the files on GitHub Pages (or any static host) and it works.

**No cookies, no tracking, no analytics.** The only thing stored in the browser is
the chosen language (`localStorage` key `forge-lang`), a functional preference.

---

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, four categories, the five commissioning steps |
| `products.html` | Craft, indicative prices, lead times, film & fantasy policy |
| `typology.html` | Typologies and references: drawn plates per period plus a reading list |
| `forge.html` | The workshop - placeholder structure for photos and video |
| `warranty-care.html` | Warranty, maintenance guidelines, repair service |
| `legal-safety.html` | 18+ verification, no-refund rule, import law, shipping |
| `inquire.html` | Commission inquiry form + WhatsApp route |
| `styles.css` | All styling; design tokens are the custom properties at the top |
| `i18n.js` | EN/NL dictionary, language switcher, mobile navigation |
| `form.js` | Inquiry form handling (email, no third party) |
| `404.html` | Not-found page, in house style, linked with root-absolute paths |
| `images/*.svg` | Drawn illustrations standing in for photographs |
| `images/share.png` | Link preview image, 1200x630, rendered from `share.svg` |
| `sitemap.xml`, `robots.txt` | For search engines |
| `CNAME` | Custom domain for GitHub Pages |

---

## What to replace before going live

Everything below is a deliberately searchable placeholder - grep for it.

### 1. Brand name - done

The name is set to **Talen Workshop** across the header, the footer and every
page title. The line under the name in the header is a description rather than
a name, so it is translated: `common.brandSub` in `i18n.js` holds
*Historical forge & bowyer, Staphorst* and *Historische smederij & boogmakerij,
Staphorst*. Change the name itself with:

```bash
grep -rln "Talen Workshop" . | xargs sed -i 's/Talen Workshop/New Name/g'
```

### 2. Contact email - done

Set to `info@talenworkshop.com` in three places: `CONTACT_EMAIL` in `form.js`
(used to build the mailto the inquiry form opens), the "Prefer plain email?"
block in `inquire.html`, and the repair button in `warranty-care.html`. To
change it:

```bash
grep -rln "info@talenworkshop.com" . | xargs sed -i 's/info@talenworkshop\.com/new@address.com/g'
```

### 3. WhatsApp number - `https://wa.me/31600000000`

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

### 6. Photographs

Every image slot currently holds a drawn SVG illustration, not a photograph.
They are there so the site does not look unfinished while the camera work is
still to come, and they are meant to be thrown away. The caption under each one
says as much, in both languages (`media.caption` in `i18n.js`).

Four on `products.html`: `longbow.svg`, `shield.svg`, `spear.svg`, `sword.svg`
(4:3). Four on `forge.html`: `workshop.svg`, `forging.svg`, `tillering.svg`,
`sources.svg` (16:9).

Swapping one for a real photograph means changing the `src`, the dimensions and
the alt key, and dropping the caption:

```html
<!-- illustration -->
<figure class="media">
  <img src="images/workshop.svg" width="1200" height="675" loading="lazy"
       data-i18n-attr="alt:media.alt.workshop" alt="Line illustration of the workshop">
  <figcaption data-i18n="media.caption">Illustration - photographs will replace this</figcaption>
</figure>

<!-- photograph -->
<figure class="media">
  <img src="images/workshop.jpg" width="1600" height="900" loading="lazy"
       alt="The coal forge and anvil in the Staphorst workshop">
</figure>
```

Write the `alt` text yourself and describe what is actually in the frame; a
screen reader user gets nothing else. Keep photographs under roughly 300 kB and
save them at twice the display width, no larger.

### 6b. The reference plates

`typology.html` carries three drawn plates: `typology-spears.svg` (shapes on a
date axis, 700-1100), `typology-swords.svg` (six hilts, 9th to 15th century)
and `typology-shield.svg` (a cross-section through a round shield). They are
own work, drawn by shape family and deliberately **not** labelled with the type
codes of any published typology, because those codes belong to their authors
and getting one wrong on an invoice is worse than not using one.

Each entry in the bibliography carries a link. Petersen 1919 is out of
copyright and points at the full scan on archive.org; the rest point at their
Open Library catalogue record, which shows editions and, where one exists, a
borrowable copy. Solberg's 1984 dissertation has no record anywhere I could
find, so it is marked as having no digital edition rather than linked to a
guess.

The links and the publication years come from Open Library's own search API.
Click through them once before the site goes public: a wrong year in a reading
list is exactly what a customer who owns the book will notice.

### 7. Domain

`CNAME` currently contains the domain this repository was set up with. Change it
to the forge's domain, then point the DNS at GitHub Pages and enable
*Settings → Pages → Custom domain* with *Enforce HTTPS*.

---

## Link previews, sitemap and 404

Every page carries Open Graph and Twitter card tags, so pasting a link into
WhatsApp, Signal or Slack shows the title, a description and `images/share.png`
instead of a bare URL. Two things to know about them.

They are **English only**. Scrapers do not run JavaScript, so they never see the
Dutch side of `i18n.js`; the preview stays English whichever language the
visitor would have landed in.

They point at **https**. Until the GitHub Pages certificate is issued, scrapers
cannot fetch the image and the preview will stay blank. This fixes itself the
moment HTTPS works - nothing to change here.

To redraw the preview image after editing `images/share.svg`:

```bash
rsvg-convert -w 1200 -h 630 -o images/share.png images/share.svg
```

Keep it at 1200x630. Anything much smaller and WhatsApp falls back to a
thumbnail beside the text rather than a banner above it.

`sitemap.xml` lists all seven pages with a `lastmod` date. Update that date when
a page changes materially; it is a hint to crawlers, not a rule. `404.html` is
served by GitHub Pages for any missing path at any depth, which is why its links
and assets start with `/` instead of being relative.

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
then reference it from the HTML.

The header carries one `.lang-toggle` button, not a pair. It always shows the
language you would move to, so it reads NL while the page is English. A third
language would need a real menu there: add the section to `DICT`, extend
`SUPPORTED`, and replace the single button with a list.

The top bar holds four links; Home sits in the logo and only reappears as a
link inside the mobile panel (`.nav-home`). Care & Warranty and Legal &
Shipping live in the footer, which lists every page.

---

## Design tokens

All colour, type and spacing values sit at the top of `styles.css` under
`:root`. Change them there, not in the rules below.

```css
--bg:          #111110;   /* page background  */
--bg-raised:   #181816;   /* panels, inputs   */
--ink:         #F2EFE9;   /* body text        */
--ink-muted:   #A39E93;   /* secondary text   */
--accent:      #B87333;   /* forged copper    */
--accent-soft: #C48A47;   /* brass, links     */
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
