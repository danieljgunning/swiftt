# Swiftt Coffee website

Marketing site for **Swiftt** (also "Swiftt Coffee"), a grab-and-go specialty espresso bar in a 10-foot shipping container at 157 Orlando Street, Coffs Harbour NSW. Owner: Jasmine. It has run for about 11 years: it started as a coffee cart and is now the container. The client had no real branding or website, so the logo, illustrations and copy here are new. Facts come from their Instagram and Facebook (December 2026) and from Google reviews.

## Design direction (agreed with the designer)
- **The shack is the brand.** The hero illustration (the container at sunset, flap up, lights on, a barista waving) and the small emblem version are the centre of the identity. Build new graphics from these.
- **One palette, taken from the hero sunset.** Indigo, plum, rose, coral, peach and apricot, with warm blush paper for the light sections. **Do not** bring back black/white/bright-orange combinations, hard black offset shadows or bright yellows.
- **Keep it simple.** Short copy, one or two lines per idea. Flat, quiet illustration: silhouettes against a glowing window, no clutter.
- **Rejected; do not reintroduce:** the swift bird (in the logo or anywhere else), the road and footpath in front of the shack, the scrolling marquee band, floating notice boxes in the hero, a sticker style with chunky black borders.

## Stack
- Static site. Plain HTML, CSS and vanilla JS. No build step and no dependencies.
- `index.html`: a single page with these sections in order: hero, how it works (`#ahead`), story, menu, reviews, visit (`#visit`), footer.
  - The wordmark is defined once as `<symbol id="wordmark">` at the top of `<body>` and reused with `<use>`. It takes its colour from CSS `color`.
  - The hero shack (`svg.shack`) is inline SVG. It has a ribbed indigo body, a raised flap with a warm glow on its underside, a lit window with festoon bulbs (`.bulbs`, flickering), and silhouettes of the espresso machine, the grinder and a waving barista (`.wave-arm`).
  - The sky (gradient, stars, rising sun, two hill layers and the land) is built from CSS and an SVG layer in `.sky`.
- `css/styles.css`: all styles, with design tokens in `:root`. Breakpoints are at 900 and 600px. `prefers-reduced-motion` turns off all animation.
- `js/main.js`: the open/closed pill, today's row in the hours table, the Christmas notice under the hours, and reveal-on-scroll. There is no top bar or fixed header: the user had it removed. Instead the logo (`svg.hero-logo`) sits at the top left of the hero and scrolls away with it.
  - **Editable data at the top of `main.js`:** `HOURS` (by day number, 0 = Sunday, as decimal hours) and `CLOSURES` (holiday shutdowns with a notice). Both use Coffs Harbour time (`Australia/Sydney`).
  - If the hours change, also update the hours table in `index.html` (its rows use `data-days`) and the JSON-LD block in `<head>`.
- **Fonts** come from Google Fonts. The user chose option D from `font-options.html`, then replaced its italic with Playfair Display (from `accent-options.html`). Each font has a fixed job:
  - **Bricolage Grotesque** is for everything structural: headings in heavy uppercase (h1, h2, step and menu titles), body text, buttons, numbers and the address.
  - **Playfair Display italic** (weight 500) is for every accent word in a heading, the small section labels (`.kicker`, e.g. *Our story*), the menu descriptions and the review quotes. The user rejected Instrument Serif as too tall.
  - Don't add a third font, tracked or spaced-out small capitals, or `font-stretch`.
- **Font loading** is an `@import` at the top of `css/styles.css`, next to the `font-family` names, not a `<link>` in `index.html`. Before this, a cached old page paired with a new stylesheet made Playfair fall back to Georgia on the live site. The stylesheet and script links in `index.html` carry a version (`?v=...`). **Bump it whenever CSS or JS changes**, so browsers fetch the page and its stylesheet together (GitHub Pages caches files for 10 minutes).
- `font-options.html`: a mockup page, not linked from the site, comparing four type systems. Option D (Bricolage Grotesque + an italic serif) was chosen.
- `accent-options.html`: a mockup page, not linked from the site, comparing italic fonts. **Playfair Display was chosen and is applied.** Every italic comes from `--serif` in `:root`.
- Local preview: `python -m http.server 5173` (also set up in `.claude/launch.json` as `site`).

## Brand assets (`assets/`)
- `logo.svg`: the word SWIFTT in monoline letters inside a thin box, following their existing Instagram avatar. The double T shares one crossbar. The letters are drawn as stroked paths, not a font, so the font change doesn't affect them.
- `emblem.svg` and `emblem-1080.png`: a round badge of the shack at sunset. The PNG is for social avatars.
- `favicon.svg`: a tiny shack on a sunset tile.
- `og-image.png` (1200×630): the share image, rendered from the hero with headless Edge. Re-render it if the hero changes.
- **Palette**:
  - Sky: night `#1b1d38`, indigo `#2a2b52`, plum `#5c4878`, rose `#b0667f`, coral `#e9876b`, peach `#f2a47e`, apricot `#ffc17f`, glow `#ffe6c4`
  - Container: body `#251f40`, rails `#1e1935`, flap `#352d5c`. Window silhouettes `#a85d6c` and `#8e4f68`.
  - Light sections: blush `#fbf1ea`, shell `#f5e4da`, ink `#221f3f`, muted `#7a6a80`
- **Voice**: warm, quick, local and brief. Their own phrases: "grab & go", "specialty coffee", "call or text ahead", "we'll spot your car".

## Facts in use
- Address: 157 Orlando Street, Coffs Harbour NSW 2450, just off the highway on the way to the Jetty. The container is at a service station whose fuel brand is changing, so the site doesn't name it.
- Phone / SMS: 0411 170 428 (`tel:` / `sms:` links use +61411170428)
- Hours: Mon–Fri 5:30am–12pm, Sat 6:30am–12pm, Sun closed
- Christmas 2026: closed 25 Dec to 4 Jan, back Tue 5 Jan 2027 (in `CLOSURES`; the notice hides itself after 4 Jan)
- Instagram: https://www.instagram.com/s.wiftt/ · Facebook: https://www.facebook.com/p/Swiftt-100063705244276/
- "200+ coffees a day" and "10ft container" come from their own posts.
- **Our story** is two plain sentences plus three numbers (11 years, 10ft, 200+ a day). They come from Jasmine's 11-year anniversary Instagram post: she started with a big coffee cart at 23, and it's now a container on Orlando Street. The timber lining and hanging lights are visible in their Instagram photos. The user asked to leave out "knowing nothing about business", "regulars have become friends" and the line about knowing orders by car. Keep it accurate, short and sweet: no rhetoric, no lists or arrows, and leave her kids out.
- Google rating 4.9 (about 45 reviews, Dec 2026). The quotes are shortened excerpts of real Google reviews, attributed by first name and initial.

## To confirm with the client
- **Menu**: no menu is published. The site lists only items seen in posts (espresso, cold drip, salted caramel cold foam, something sweet) and has no prices.
- **Beans and milk**: Artisti Coffee Roasters and Little Big Dairy were mentioned by third parties but aren't confirmed, so neither is on the site.
- **Story**: it uses Jasmine's name and her age when she started (23). Check she's happy with both.
- **Christmas dates**: check they're for the 2026–27 break.
- **Map**: the Google Maps embed searches the street address. Swap in the place's embed URL if they have a Google Business listing.
- No custom domain yet. The code is on GitHub at https://github.com/danieljgunning/swiftt (branch `main`), and the site is live on GitHub Pages at https://danieljgunning.github.io/swiftt/.
