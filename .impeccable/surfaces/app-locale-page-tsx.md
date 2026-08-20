---
version: 1
slug: "app-locale-page-tsx"
primary_target: "app/[locale]/page.tsx"
related_targets: []
---

# Homepage surface brief

## Scope and mode

- Route: `app/[locale]/page.tsx`
- Mode: Persuade
- Scope: the English and French marketing homepage only. Legal and support content remain untouched.

## Audience, job, action, and proof

- Audience: iPhone users who save sounds from videos or TikTok and want the exact moment again.
- Job: understand within seconds that LoopPocket turns a video moment into a reusable local audio loop.
- Primary action: open the official App Store listing.
- Proof: the five current App Store screenshots and the explicit import → trim → replay sequence.

## Chosen direction

- World: a saved-moments contact sheet, using crop marks, frame counters, matte black surfaces, warm white type, dusty mauve rules, and LoopPocket pink.
- Approved comp: `.impeccable/mocks/homepage-contact-sheet-approved.png`.
- Memorable moment: three tall real screenshots form an offset contact-sheet wall that crosses the first fold while the offer and App Store action stay immediately legible.

## Composition and implementation inventory

| Ingredient | Commitment | Medium |
| --- | --- | --- |
| Navigation | Compact brand, section links, language control, App Store action | Semantic HTML/CSS with inline SVG Apple mark |
| Hero type | Heavy condensed grotesk, two authored lines on desktop, left aligned | Self-hosted Barlow Condensed ExtraBold + CSS |
| Screenshot wall | Three current App Store screenshots, offset and rotated like contact prints | Existing JPEG assets + semantic `figure` elements |
| Contact marks | Crop corners, vertical frame labels, filename captions, thin mauve rules, matte paper grain | CSS details + generated raster texture + text |
| Workflow | Import, pick the moment, replay, connected by one authored waveform line | Semantic HTML + authored SVG |
| Proof rail | Remaining screenshots paired asymmetrically with concise real product copy | Existing JPEG assets + CSS grid |
| Primary action | Official App Store listing, high-contrast pink action with Apple mark | Semantic anchor + inline SVG |
| Motion | One orchestrated screenshot settling/parallax moment; visible by default | CSS transforms, scroll-driven progressive enhancement, reduced-motion fallback |

## Component grammar

- Corners: 14px for screenshot frames, 12px for CTA; small controls may be pill-shaped.
- Lines: 1px dusty-mauve rules and crop marks, never border-plus-shadow on the same surface.
- Elevation: deep downward tinted shadows only on physical contact prints.
- Type ramp: display 56–94px, section headings 40–64px, body 16–20px, captions 11–12px.
- Density: the first fold is image-dense on the right and quiet around the copy; later sections alternate dense proof with large negative space.

## Responsive contract

- Desktop: offset three-print wall beside the offer.
- Tablet: two prints stay visible and the third becomes part of the next rail.
- Mobile: the offer leads, followed by a horizontally scrollable snap rail; no text is baked into generated imagery.

## Unresolved decisions

- None for this implementation. Pricing, testimonials, ratings, and benchmarks are intentionally excluded because no verified evidence was supplied.
