# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + React + TypeScript, three.js for the 3D world, GSAP + ScrollTrigger for scroll driving.
Chosen by the user over the Vite SPA in BLUEPRINT.md so product pages and checkout can be added later with SEO.
The 3D scene follows BLUEPRINT.md's architecture, adapted for Next.js per its section 17 step 5 (`'use client'`, `dynamic(..., { ssr: false })`).

## Users

Thai-speaking shoppers browsing on phone or desktop, arriving from social links or ads, who want to discover products across several categories and add them to a cart. (Inferred from the brief; no research data.)

## Product Purpose

MITI (มิติ, "dimension") is a multi-category online store whose storefront is a scroll-driven journey: the visitor flies through a glowing portal into one world per category. Success = visitors understand each category quickly, find a product, and add it to the cart.

## Positioning

Each category is its own world reached through a portal; the 3D journey is the catalogue's navigation, not decoration. Content must stay as readable as an ordinary shop.

## Capabilities and Constraints

- 4 categories / 4 worlds: gadget & tech, fashion & beauty, home & living, food & drink.
- Cart stored on the device (localStorage). Payment/checkout is not built yet — an open decision.
- Product pages with their own URLs are planned but not built yet.
- Must work without WebGL (fallback shows content and the product grid).
- Thai first; headings need line-height ≥ 1.35 for stacked Thai marks.

## Brand Commitments

Name "MITI" (มิติ) is a placeholder chosen by the user; may change.

## Evidence on Hand

None. All products, prices and copy are placeholders in `data/`. No testimonials, reviews, sales numbers, or partner logos exist — do not fabricate them.

## Product Principles

1. The scene moves between categories; it holds still while the visitor reads and shops.
2. Every product reachable in the 3D journey is also reachable in a plain list.
3. Price and the add-to-cart action are always obvious and in the same place.
4. Performance on mid-range phones beats extra spectacle.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` and offer a pause-motion control (as in BLUEPRINT.md). Keyboard and screen-reader access to all products and the cart.
