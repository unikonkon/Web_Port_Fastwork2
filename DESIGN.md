---
name: MITI
description: A storefront drawn as a 1970s airbrushed sci-fi paperback series, one cover-world per category, reached through hazard-striped warp rings.
colors:
  hazard: "#ffc21a"
  hazard-ink: "#17120c"
  accent-launch: "#ffb347"
  accent-tech: "#ff6a1f"
  accent-style: "#ffd166"
  accent-home: "#1fb5a8"
  accent-taste: "#ff4f7b"
  world-ink-launch: "#8a3d12"
  world-ink-tech: "#0b5c58"
  world-ink-style: "#8e1f5c"
  world-ink-home: "#9a3a20"
  world-ink-taste: "#2f6b26"
  sky-launch-top: "#170b33"
  sky-launch-mid: "#6b1d5c"
  sky-launch-horizon: "#ff7a59"
  sky-tech-top: "#04262c"
  sky-tech-mid: "#0d6b67"
  sky-tech-horizon: "#ff9a3c"
  sky-style-top: "#2c0631"
  sky-style-mid: "#9c2266"
  sky-style-horizon: "#ffb0c4"
  sky-home-top: "#231040"
  sky-home-mid: "#b4482b"
  sky-home-horizon: "#ffc36b"
  sky-taste-top: "#0b2a1c"
  sky-taste-mid: "#4a9a3c"
  sky-taste-horizon: "#e2f56b"
  paper: "#f6efe0"
  paper-deep: "#ebdfc4"
  cream-on-sky: "#fff6e6"
  ink: "#1a1410"
  ink-2: "#4b3e31"
  ink-3: "#6a5b4b"
typography:
  display:
    fontFamily: "Unbounded, Kanit, sans-serif"
    fontSize: "clamp(92px, 18vw, 280px)"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Kanit, sans-serif"
    fontSize: "clamp(30px, 2.6vw, 40px)"
    fontWeight: 700
    lineHeight: 1.35
  title:
    fontFamily: "Kanit, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Bai Jamjuree, Kanit, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Bai Jamjuree, Kanit, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.2
  numeral:
    fontFamily: "Unbounded, sans-serif"
    fontSize: "16px"
    fontWeight: 800
    lineHeight: 1.2
    fontFeature: "tnum"
rounded:
  sm: "6px"
  md: "12px"
  lg: "18px"
  pill: "999px"
spacing:
  gutter: "clamp(18px, 4vw, 56px)"
  header: "64px"
  shelf-gap: "22px"
components:
  button-primary:
    backgroundColor: "{colors.hazard}"
    textColor: "{colors.hazard-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "10px 22px"
    height: "46px"
  button-primary-disabled:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.ink-3}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "10px 22px"
    height: "46px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-add:
    backgroundColor: "{colors.hazard}"
    textColor: "{colors.hazard-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
    height: "42px"
  cart-button:
    backgroundColor: "{colors.hazard}"
    textColor: "{colors.hazard-ink}"
    rounded: "{rounded.pill}"
    padding: "0 8px 0 16px"
    height: "42px"
  nav-chip:
    backgroundColor: "transparent"
    textColor: "{colors.cream-on-sky}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  nav-chip-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.hazard-ink}"
  cover-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  price-sticker:
    backgroundColor: "{colors.hazard}"
    textColor: "{colors.hazard-ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.pill}"
    size: "70px"
  paper-plate:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "30px 28px 26px"
  night-panel:
    backgroundColor: "{colors.hazard-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "18px 18px 12px"
  qty-stepper:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "40px"
---

# Design System: MITI

## Overview

**Creative North Star: "The Paperback Spinner Rack"**

MITI is a rack of 1970s sci-fi paperbacks. Each product category is one book in the series (SF·01 to SF·04), and each book has its own airbrushed cover sky. The visitor flies through yellow-and-black hazard-striped warp rings from one cover to the next. Wherever they stop to read or shop, the content sits on cream, toothed back-cover paper with warm ink, so a dramatic sky never costs legibility. The page is loud on the cover and calm in the copy.

The page is dense where the products are and open where the journey is. Hero and travel spacers give over the whole viewport to the sky, the WebGL set pieces and colossal Latin numerals. World sections pack a sticky paper intro beside a shelf of small cover cards. Material is the whole idea: smooth airbrushed gradients and soft halos in the sky, matte paper with fine grain in the panels, and hazard livery wherever something acts or moves you. Motion happens between worlds. While the visitor reads, the scene holds still, and it can be paused at any time.

The world rejects the dark page with a neon ring. Skies are lit, saturated gradients with a warm horizon, never a flat black field with a glowing outline.

**Key Characteristics:**
- Three-stop airbrushed sky per world (top, mid, horizon), repainted across the whole page as the visitor passes each warp ring.
- Cream paper panels with fractal "tooth" grain, warm ink text and long soft violet-black lift shadows.
- Yellow/black hazard stripe as the action and travel material: buttons, cart, portal rings, route rail, cart-drawer edge.
- Black-weight extended Latin (Unbounded) for the wordmark and chapter numbers; slanted heavy Thai (Kanit italic) for headings.
- Round, tilted price stickers in the world's accent colour.
- Paperback vocabulary carried into the UI: series codes, spines, corner tabs, a cargo-manifest cart, dashed rules.

## Colors

The palette is five painted skies over one cream paper stock, and a single hazard yellow does all the work of action.

### Primary
- **Hazard Yellow** (`hazard`): the store's action colour. It fills the primary button, the add-to-cart button, the cart button, the focus ring (3px), text selection, the scrollbar thumb and the "new" flag, and it is the warm half of every portal ring and route-rail stripe.
- **Hazard Ink** (`hazard-ink`): the black half of the stripe. It is the text and 2px border on every hazard surface, the cart badge, and the base of the dark header and night panels at 86–97% opacity.

### Secondary
- **World Accents** (`accent-launch` Apricot Flare, `accent-tech` Booster Orange, `accent-style` Marigold, `accent-home` Lagoon Teal, `accent-taste` Coral Pink): one per world. Each accent colours its world's price stickers, corner-tab series code, nav dot, route-rail stop and portal glow. Every accent has a paired near-black `onAccent` (defined in `lib/worlds.ts`) tinted toward its hue for text on that accent.
- **World Inks** (`world-ink-launch` Kiln Brown, `world-ink-tech` Deep Lagoon Ink, `world-ink-style` Mulberry Ink, `world-ink-home` Rust Ink, `world-ink-taste` Fern Ink): each world's text colour on paper, exposed as `--c-ink`. They clear at least 5.6:1 on paper and 4.8:1 on aged paper. They set the model code on cards, the dialog and the featured panel, the world subtitle line, and the cart's tilted series stamp. They are the only world-tinted colours used for text on paper.

### Tertiary
- **Cover Skies** (`sky-<world>-top / -mid / -horizon`): the three gradient stops of each world's cover. Launch: Deep Violet Night → Plum → Sunset Coral. Tech: Abyss Teal → Deep Lagoon → Afterburn Orange. Style: Night Orchid → Magenta Rose → Blush. Home: Dusk Indigo → Rust → Amber Dusk. Taste: Kelp Night → Sea Green → Lime Glow. The sky is painted at 180° with the mid-stop at 58–64%. A radial horizon bloom of the third stop mixed toward white rises from the bottom. The fixed page backdrop, every cover card, the product dialog cover, manifest thumbnails and the series spines all use the trio of the product's own world.

### Neutral
- **Toothed Paper** (`paper`): every surface you read on. Product cards, world intros, the featured panel, the closing plate, the toast, the dialog and the cart drawer all use it, layered under the `--tooth` grain except in the dialog and drawer.
- **Aged Paper** (`paper-deep`): the cart footer band, the disabled checkout, and qty hover.
- **Cream on Sky** (`cream-on-sky`): body text set directly on the sky. Wordmark and headings on the sky use `paper`.
- **Warm Ink** (`ink`): primary text on paper, secondary-button stroke and fill on hover, and the cart's 1.5px head and foot rules.
- **Ink 2** (`ink-2`): summaries, descriptions and blurbs on paper.
- **Ink 3** (`ink-3`): notes, counts and meta lines on paper (5.7:1 on paper, the floor for small text).

### Named Rules
**The One Book, One Sky Rule.** A product always appears on its own world's three-stop sky, and its sticker uses its own world's accent. Pass the world through `--c-a / --c-b / --c-c / --c-accent / --c-on / --c-ink` and never mix two worlds' skies on one surface. The featured panel on the cover follows the same contract, reading its world (tech) through these variables.

**The Sky Never Speaks Small Rule.** Sky mid-tones and horizons paint surfaces only. Small text on paper in a world's colour always uses that world's ink (`--c-ink`), never `--c-b`.

**The Hazard Is The Verb Rule.** Hazard yellow on hazard ink means "act here" or "travel here". It belongs to buttons, the cart, focus, portals and the route. A world accent never stands in for the add-to-cart action.

**The Paper Under Prose Rule.** Running text sits on paper in ink. Only short lines go directly on the sky: the wordmark, Thai heading lines, the hero blurb and travel captions, in cream with a soft dark text-shadow. Below 760px even the hero blurb moves onto a paper chip.

## Typography

**Display Font:** Unbounded (Latin only; falls back to Kanit, then sans-serif)
**Heading Font:** Kanit (Thai + Latin, upright and italic)
**Body Font:** Bai Jamjuree (Thai + Latin, with Kanit fallback)

**Character:** The Latin cover title is wide and black-weight, like a paperback series masthead. Thai headings lean forward in heavy italic Kanit, which gives the pace of a pulp tagline. Bai Jamjuree's squared, technical Thai keeps product copy and controls plain and legible. Unbounded returns at 800 for every figure, so prices, codes and counts read as stamped numerals.

### Hierarchy
- **Display** (Unbounded 900, clamp(92px, 18vw, 280px), line-height 0.84, -0.035em): the MITI wordmark, cream, about half the viewport wide. Chapter numerals on travel spacers use the same face at clamp(110px, 17vw, 260px), line-height 0.8, -0.04em. The header brand is 22px at +0.02em.
- **Headline** (Kanit italic 700, clamp(30px, 2.6vw, 40px), line-height 1.35): world titles. The same voice runs from 26px to 50px across the hero tagline, travel captions, the dialog title, the closing plate and the cart title (26px). The subtitle line drops to 0.62em, weight 600, in the world's ink.
- **Title** (Kanit 600, 18px, line-height 1.4): product names on cards. The featured product is 22px, the cart empty state 20px.
- **Body** (Bai Jamjuree 400, 16px, line-height 1.7): blurbs and descriptions. Card summaries are 14px at line-height 1.6, and blurbs cap at 38ch.
- **Label** (Bai Jamjuree 600–700, 13–15px): buttons (700/15px), nav chips (600/15px), status and meta (600/13px).
- **Numeral** (Unbounded 800, 11–24px, tabular numerals): prices (16px card, 20px featured, 24px dialog, 22px cart total), series and model codes (11–12px, +0.05em; model codes in the world's ink on paper), model codes, manifest numbers and cart badge.

### Named Rules
**The Latin Shouts, Thai Leans Rule.** Unbounded 900 is only for the Latin wordmark and chapter numerals. Thai headings are always Kanit italic 600–700 and are never set in Unbounded.

**The 1.35 Floor Rule.** Every heading that can hold Thai keeps line-height ≥ 1.35 so stacked marks never collide. Only the Latin-only wordmark (0.84) and numerals (0.8) go tighter.

**The Stamped Figure Rule.** Every price, count and code is Unbounded 800 with `font-variant-numeric: tabular-nums`, so figures line up and never reflow as quantities change.

## Layout

The page is a vertical journey with two kinds of space. **Travel spacers** (96svh, 70svh below 800px) give the viewport to the sky and the WebGL scene. A sticky chapter mark sits at 38% from the top: a colossal two-digit numeral beside the world title and "gate n of 4". **World sections** are a two-column grid: a sticky paper intro (300–380px) and a shelf of cover cards (`repeat(auto-fill, minmax(230px, 1fr))`, gap 22px). The right padding is widened by 40px to clear the fixed route rail. The horizontal gutter is `clamp(18px, 4vw, 56px)` everywhere, and the sticky header is 64px tall (108px when it wraps below 760px).

The cover (hero) is a full-height flex column. The wordmark and Thai tagline sit top-left. The foot is a two-column grid: a paper featured panel (≤560px) at bottom-left and a night-panel series index (≤420px) at bottom-right, leaving centre-right open for the ship and the first warp ring.

Between 1101px and 1700px, where the shelf runs exactly three columns, the middle column drops 28px so the sky shows between covers. Outside that range the shelf is unstaggered. Responsive steps: at 1100px the route rail hides, worlds stack to one column with the intro unstuck (max 640px), and the hero foot stacks. At 760px the header wraps with a horizontally scrolling nav row, the fixed status capsule hides and the motion pause toggle (40px) moves into the header beside the cart, and the dialog stacks cover over copy. At 600px the shelf is two columns at gap 14px and card actions stack full-width. At 380px the wordmark is fixed at 84px and the cart label hides.

**The Still While Reading Rule.** Spectacle lives in the travel spacers and on the cover. World sections hold the scene still so the shelf reads like an ordinary shop, and every product reachable in the journey is in the plain shelf grid.

## Elevation & Depth

Depth is a stack of painted layers. The fixed sky gradient sits at z -3 with a radial horizon glow and a white fractal grain overlay at 16% opacity in overlay blend. The WebGL scene sits at z -2 and fades in over 0.8s. A full-screen warp veil sits at z -1: a radial white-to-horizon flash whose opacity tracks `--warp-flash` as the visitor crosses a ring. Content floats above. Paper surfaces lift off the sky with long, soft, violet-black ambient shadows. Nothing uses a hard edge or an offset.

The 3D scene uses the same material language. Ships, rings and hulls are flat-shaded cream (`#ece3cf`) with a 256×32 diagonal hazard texture as livery. Suns are airbrushed shaders: a vertical two-colour disc with a wide, soft halo (falloff power 2.2) and no hard rim. Each world has two or three huge nebula banks painted from 26 additive radial blobs in its own sky colours, with edge-masked borders at 0.85 opacity. Planets are banded with seeded gradient stripes. Warp-ring interiors are spiral shaders tinted with the next world's sky.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 22px 44px -22px rgb(12 4 24 / 0.6), 0 6px 14px -6px rgb(12 4 24 / 0.35)`): resting elevation for every paper panel, card, night panel and the status capsule.
- **Lift High** (`box-shadow: 0 30px 60px -24px rgb(12 4 24 / 0.7), 0 10px 20px -8px rgb(12 4 24 / 0.4)`): hovered cards, the toast, the product dialog.
- **Hazard Glow** (`box-shadow: 0 10px 22px -12px rgb(255 194 26 / 0.85)`, hover `0 16px 28px -12px rgb(255 194 26 / 0.95)`): the yellow under-glow of the primary button.
- **Sticker** (`box-shadow: 0 8px 16px -8px rgb(0 0 0 / 0.55), inset 0 0 0 3px rgb(255 255 255 / 0.35)`): the price sticker's drop and printed inner rim.
- **Cover Title** (`text-shadow: 0 10px 24px rgb(23 11 51 / 0.45), 0 30px 70px rgb(23 11 51 / 0.35)`): the wordmark's airbrushed lift off the sky. Headings and copy on the sky use a single soft shadow, `0 2px 14–18px` dark at 0.45–0.8.

### Named Rules
**The Airbrush, Never Ink-Line Rule.** Depth comes from soft gradients, halos and long diffuse shadows. Sky elements have no hard rims or outline glows, and no shadow is offset without blur.

**The Lift On Approach Rule.** Paper rests at Lift. Pointer approach raises a card 6px with a -0.4° tilt and deepens the shadow to Lift High, eased on `cubic-bezier(0.16, 1, 0.3, 1)`.

## Shapes

Shapes come from printed matter: slightly rounded paper, round stickers, pill-shaped controls. Radii are 6px for action buttons, the skip link and manifest thumbnails. Cards, the toast, the featured art and the corner tab are 12px. Panels, plates, the night panel and the dialog book are 18px. Nav chips, the cart button, the badge, the qty stepper, the status capsule and the scroll cue are full pills. Stickers, nav dots, rail stops and the motion toggle are perfect circles.

Several paperback motifs recur. The **series code corner tab** is flush to a panel's top-right, rounded only bottom-left (12px), and filled with the world accent. **Spines** are 10×30px bars with a 3px radius, filled with the world's sky gradient. **Dashed 1px rules** at 18–25% ink or cream divide lists, specs, counts and manifest lines. **Tilted stamps**: the price sticker sits at -11°, and the manifest series stamp at -4° with a 1.5px currentColor border. Cover art sits on a soft white "rising planet" disc behind the product. Product illustrations are airbrushed SVGs: one lit body gradient, one detail colour, a white specular streak and a soft contact shadow.

## Components

### Buttons
Chunky and tactile, like a hazard-taped switch.
- **Shape:** gently squared (6px), 2px hazard-ink border, minimum 46px tall (42px compact).
- **Primary:** hazard yellow fill, hazard-ink text and border, Bai Jamjuree 700/15px, padding 10px 22px, Hazard Glow beneath.
- **Hover / Focus:** rises 2px, and a faint -45° hazard stripe (10px bands at 9% ink) washes across the fill while the glow deepens. Active returns to 0. Focus is the global 3px hazard outline at 3px offset. Transitions are 0.25s on the ease-out curve.
- **Disabled:** aged-paper fill, ink-3 text and border, no glow, `not-allowed` cursor. The unbuilt checkout uses this state.
- **Secondary:** transparent with a 2px warm-ink stroke, used on paper. Hover inverts to an ink fill with paper text.
- **Add to cart (compact):** the primary treatment at 42px with 8px/16px stripes, a 2.5-stroke plus icon, rise 1px on hover, press 1px down. It always sits at the right of the card's action row, opposite the price.
- **Text button:** underlined 1.5px at 0.3em offset. Hover thickens the underline to 3px.
- **Icon button:** a 42px circle with a 1.5px currentColor stroke that inverts to ink on hover.

### Chips
- **World nav chip:** pill, 8px 14px, Bai Jamjuree 600/15px in cream at 78%, led by an 8px dot in the world's accent. Hover lifts to full cream on 8% cream. The current world inverts to a paper fill with hazard-ink text.
- **"New" flag:** a hazard pill (2px 10px, 700/12px) in a cover's top-right corner.

### Cards / Containers
- **Cover card (signature):** a small paperback. The top is the world's sky at aspect 5:5.2 with a rising-planet disc, the product art at 80%, a cream Unbounded series code top-left and a tilted price sticker bottom-right. Below is toothed paper with the name (Kanit 600/18), the model code in the world's ink and a 14px summary, then an action row with the price on the left and add-to-cart on the right. Corners are 12px with Lift at rest and Lift High plus a 6px rise and -0.4° tilt on hover. The art floats up 6px and scales to 1.04.
- **Paper plate (world intro, featured, closing):** toothed paper, 18px radius, Lift, 30px 28px 26px padding, accent corner tab. The world intro is sticky 28px below the header.
- **Night panel (series index, status capsule):** hazard ink at 86–90%, 18px radius (pill for the status), cream text, dashed cream dividers. Rows of the series index are spine, code, title and count.

### Inputs / Fields
- **Quantity stepper:** a 1.5px ink pill holding two 40px icon buttons (32px compact) and an Unbounded 800 tabular count. Hover is aged paper. Disabled ends drop to ink-3 at 45% opacity.

### Navigation
- **Header:** sticky, 64px, hazard ink at 90% (97% below 800px) with a 12% cream hairline. It holds the Unbounded 900 wordmark, the world chips and the hazard cart pill with an inverted count badge that bumps to 1.45× for 0.6s when an item is added. At 760px and below the header also carries the 40px motion pause toggle.
- **Route rail:** fixed right, 46vh. A 3px track fills top-down with vertical hazard stripes (8px yellow / 4px ink) in step with the journey. Stops are 14px cream-ringed circles that fill with the world accent once passed. Hidden below 1100px.
- **Status capsule:** a fixed bottom-left night pill showing the world dot, series code, distance in light-years (tabular) and a 32px motion pause toggle, which turns hazard on hover. Above 760px only; below that the toggle moves into the header.

### Product Dialog (signature)
The open book. A two-column 940px spread at an 18px radius with Lift High: the world-sky cover with art and an 84px sticker on the left, the back-cover copy on paper on the right. The copy holds the model code, a Kanit italic title, the description, dashed spec rows, then the price, stepper and a full-width primary button that shows the running total. It opens with a 0.45s rise and scale from 0.97 over a 72% violet-black backdrop, and stacks below 760px.

### Cart Drawer (signature)
The cargo manifest. A 440px right-edge drawer on plain paper. Its left edge is a 6px -45° hazard-stripe border, and it slides in 40px over 0.4s. A 1.5px ink rule separates the head and foot. Each line holds a two-digit manifest number, a 64px sky-gradient thumbnail, the name, the model with a tilted series stamp in the world's ink, a compact stepper, the line price and a text "remove". The aged-paper foot carries the Unbounded total.

## Do's and Don'ts

### Do:
- **Do** pass each product's world into its surface through `--c-a / --c-b / --c-c / --c-accent / --c-on / --c-ink` so its sky, sticker, code and on-paper text all come from one world.
- **Do** set anything longer than one sentence on toothed paper (`#f6efe0` plus tooth grain) in warm ink, and lift it with the Lift shadow.
- **Do** use hazard yellow on hazard ink, with a 2px ink border, for every add-to-cart and cart control, and keep price and add-to-cart together in the same row.
- **Do** set prices, counts and codes in Unbounded 800 with tabular numerals.
- **Do** keep Thai-capable headings at line-height ≥ 1.35, set in Kanit italic 600–700.
- **Do** ease UI motion on `cubic-bezier(0.16, 1, 0.3, 1)` and honour both `prefers-reduced-motion` and the pause toggle, which stop all animation.
- **Do** paint new sky elements as airbrush: graded discs, soft halos, edge-masked nebula banks.

### Don't:
- **Don't** build the dark-page-plus-neon-ring storefront: no flat black field, no glowing outline rings, no neon-on-black accents.
- **Don't** set running paragraphs directly on the sky. Only the wordmark, heading lines, the short hero blurb and travel captions sit there, with a soft dark text-shadow.
- **Don't** use Unbounded for Thai text, or set Thai headings tighter than 1.35.
- **Don't** use world accents or sky colours for the add-to-cart action. Hazard is the only action colour.
- **Don't** use hard, unblurred offset shadows or hard-rimmed suns and planets.
- **Don't** put a label above a heading. Series codes live in the corner tab or after the product name, never as a heading's eyebrow.
- **Don't** set small text on paper in a world's sky mid-tone or horizon. Use the world's ink (`--c-ink`).
- **Don't** use glyph characters as icons. Icons are stroked SVG (2–2.5 stroke) at 14–20px.
