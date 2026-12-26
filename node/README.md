# SRN site (`/node/`): how to add a product

The pages under `/node/` share one stylesheet, `node/site.css`. It adapts to every screen by itself: phones, tablets, computers, upright or on their side. A new card or page that uses the blocks below needs no separate mobile version and no extra CSS.

## Add a card to Products

1. Open `node/products/index.html`.
2. Copy one whole `<article class="product">…</article>` block and paste it after the last one, inside the same `<section>`.
3. Change the picture, the name, the `meta` line (platforms · store · price), the `tag` line (one sentence), the description and the two buttons.
   - `hx solid` is the main button (white), `hx` is the second one (dark).
   - Links to other sites get `rel="noopener"`.
4. A book: copy the `<article class="product book">` block instead. It shows a cover in place of an icon and a list of editions across the card.
   - Editions list (`.editions ul`): just add, remove or edit `<li>` rows. All rows are always visible, in as many columns as the screen allows. A row with a store link (`<a href="…">`) counts as on sale: `site.js` moves it to the top.
   - A page that uses an editions list needs `<script src="../site.js" defer></script>` and `script-src 'self'` in its `Content-Security-Policy` line, as in `node/products/index.html`.

## Add a product page

1. Copy a whole product folder, for example `node/naval-warfare/`, to `node/<your-product>/` (lowercase, hyphens).
2. In `index.html` change the `<title>`, `description`, `canonical`, `og:` lines, the text and the pictures. Keep the header (`<header class="top">`) and the footer as they are: they hold the site menu and the phone menu.
3. Link the page from its card in Products.

Building blocks you can reuse: `phero` (icon, name, tagline), `section` with `h2`, `ticks` (list with diamond bullets), `cols` and `grid2` (two columns that become one on a phone), `gallery` (screenshots), `card`, `actions` (row of buttons).

## Pictures

| What | File | Size |
|---|---|---|
| Product icon (card and page) | PNG or WebP, square | 256 × 256 px, under 150 KB |
| Book cover (card) | WebP | 240 px wide, plus a 480 px wide copy for `srcset` |
| Main screenshot | WebP | 1600 px wide, plus an 800 px wide copy named `…-800.webp` |
| Gallery screenshots | WebP | 800 px wide |

- Put the pictures in your product folder, for example `node/<your-product>/img/`.
- Give every `<img>` `width`, `height` and `alt`. Add `loading="lazy"` for pictures below the first screen.
- For a big picture use `srcset` with the 800 px copy, as in `node/naval-warfare/index.html`, so phones load the small one.
- Bigger pictures still fit the screen, but they load slowly on mobile data.

## Rules

- Do not change: `node/index.html` and `node/la/` (title pages), `node/banner.jpg`, `node/la/banner.jpg`, `node/img/title-*`, `node/img/banner-*`.
- Outside `node/` do not change anything: the site root, `privacy/`, `terms/`, `join/`, `.well-known/` and `app-ads.txt` belong to another product.
- Add to `node/site.css` only if a block above really does not fit, and check the change on a phone (360 px wide) and a computer.
- Pages load nothing from other sites: no external scripts, fonts or styles. The `Content-Security-Policy` line in each page blocks them. The one exception is the visit counter (Cloudflare Web Analytics, no cookies, invisible): the `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" …>` line before `</body>`, with `https://static.cloudflareinsights.com` in `script-src` and `connect-src https://cloudflareinsights.com` in the policy. A new page copied from an existing one already has both; keep them.
- The name is "SRN" or "Synthetix Research Node™". Never "Synthetix" alone.
- No buy buttons or checkout on the site. Link to the store page instead.

## Check before publishing

- Open the page at 360 px, 390 px and 1440 px width: nothing sticks out to the side, and the menu button opens the menu on a phone.
- All links open, all pictures load.
