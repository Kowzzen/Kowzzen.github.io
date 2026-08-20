---
name: LoopPocket Homepage
description: Homepage-only saved-moments contact sheet for LoopPocket's bilingual App Store showcase.
colors:
  loop-pink: "#ff2d58"
  loop-pink-hover: "#ff4168"
  loop-pink-dark: "#9d1531"
  night: "#090708"
  warm-ink: "#fff7f4"
  pure-white: "#ffffff"
  muted-copy: "#c7b8ba"
  dusty-mauve-line: "#4b353a"
  matte-paper: "#151112"
  contact-label: "#a98890"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(70px, 5.5vw, 84px)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(42px, 5vw, 72px)"
    fontWeight: 800
    lineHeight: 1.01
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(25px, 2.2vw, 32px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.72
  button:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    letterSpacing: "0.12em"
rounded:
  focus: "8px"
  screenshot: "9px"
  compact-action: "10px"
  action: "12px"
  contact-print: "14px"
  campaign-banner: "16px"
  pill: "999px"
spacing:
  action-inline: "18px"
  mobile-inline: "24px"
  desktop-inline: "36px"
  contact-print-inset: "42px 20px 18px 12px"
  campaign-banner-inset: "68px 70px 72px"
components:
  app-store-button:
    backgroundColor: "{colors.loop-pink}"
    textColor: "{colors.pure-white}"
    typography: "{typography.button}"
    rounded: "{rounded.action}"
    padding: "0 {spacing.action-inline}"
    height: "58px"
  app-store-button-hover:
    backgroundColor: "{colors.loop-pink-hover}"
    textColor: "{colors.pure-white}"
  app-store-button-compact:
    backgroundColor: "{colors.loop-pink}"
    textColor: "{colors.pure-white}"
    typography: "{typography.button}"
    rounded: "{rounded.compact-action}"
    padding: "0 14px"
    height: "42px"
  contact-print:
    backgroundColor: "{colors.matte-paper}"
    textColor: "{colors.contact-label}"
    rounded: "{rounded.contact-print}"
    padding: "{spacing.contact-print-inset}"
  final-cta:
    backgroundColor: "{colors.loop-pink}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.campaign-banner}"
    padding: "{spacing.campaign-banner-inset}"
---

# Design System: LoopPocket Homepage

## Overview

**Creative North Star: "The Saved-Moments Contact Sheet"**

The LoopPocket homepage treats real app screenshots as physical contact prints: slightly offset, annotated with frame counters and crop marks, and set on matte black paper. The mood is cinematic and tactile without becoming nostalgic; the interface still reads as a direct, current iPhone product offer.

The visual rhythm alternates dense proof with quiet copy. LoopPocket pink carries the action, dusty mauve carries the photographic notation, and warm off-white keeps the message legible against the near-black field. A generated raster grain gives the frames material presence while every screenshot remains a real semantic image, never flattened into a decorative composite.

This system is scoped to the English and French marketing homepage only. It does not restyle or rewrite privacy, terms, or support pages, whose content and design remain untouched.

**Key Characteristics:**

- Real product screenshots presented as annotated contact prints.
- Heavy condensed promises paired with calm, highly readable body copy.
- Vivid pink action against an off-black, dusty-mauve photographic world.
- Asymmetric desktop composition that becomes ordered, swipeable proof on mobile.
- Restrained motion that settles and drifts the prints without delaying comprehension.

**The Homepage Boundary Rule.** Apply this contact-sheet identity only within the homepage surface; do not propagate it into legal or support content without a separate design decision.

## Colors

The palette feels like a darkroom illuminated by one vivid pink signal: near-black foundations, warm paper-white text, and dusty mauve technical marks.

### Primary

- **Loop Pink** (`colors.loop-pink`): the single high-attention color for App Store actions, waveform strokes, step numbers, selection, and the closing campaign field.
- **Loop Pink Hover** (`colors.loop-pink-hover`): the brighter interactive state for the primary App Store action.
- **Loop Pink Dark** (`colors.loop-pink-dark`): a restrained supporting tone for scrollbar thumbs and deeper accent structure.

### Neutral

- **Night** (`colors.night`): the homepage canvas and the anchor for maximum contrast.
- **Warm Ink** (`colors.warm-ink`): primary marketing copy; warmer than a clinical white.
- **Pure White** (`colors.pure-white`): reserved for high-contrast action labels and visible focus treatment.
- **Muted Copy** (`colors.muted-copy`): body copy, availability text, and secondary navigation.
- **Matte Paper** (`colors.matte-paper`): the physical backing of screenshot contact prints.
- **Dusty Mauve Line** (`colors.dusty-mauve-line`): one-pixel dividers, rules, and control boundaries.
- **Contact Label** (`colors.contact-label`): filename captions and frame metadata, supported by adjacent dusty-mauve crop-mark shades in the implementation.

**The Pink Means Action Rule.** Keep vivid pink concentrated on actions, active signals, and the authored waveform; it should never become a broad decorative wash except for the intentional final CTA field.

**The Dusty Annotation Rule.** Use mauve for photographic notation and structure so it remains quieter than both the product screenshots and the App Store action.

## Typography

**Display Font:** Barlow Condensed ExtraBold (with sans-serif fallback)

**Body Font:** Manrope (with system sans-serif fallbacks)

**Character:** Barlow Condensed delivers compact, poster-like certainty while Manrope keeps longer bilingual copy approachable. The contrast is deliberate: campaign language is compressed and forceful; explanation and controls remain calm and contemporary.

### Hierarchy

- **Display** (`typography.display`): uppercase hero promise, authored as two lines on wide screens and allowed to wrap naturally below the tablet breakpoint.
- **Headline** (`typography.headline`): section and closing statements, generally balanced and limited to roughly 9–14 characters per line where the composition supports it.
- **Title** (`typography.title`): workflow step titles; Manrope provides a smaller, less theatrical level.
- **Body** (`typography.body`): explanatory prose, constrained to roughly 40–55 characters per line depending on section.
- **Button** (`typography.button`): direct App Store actions with strong weight and no ornamental letterspacing.
- **Label** (`typography.label`): step counters and technical metadata; tabular numerals and uppercase treatments reinforce the contact-sheet language.

**The Condensed Promise Rule.** Use Barlow Condensed only for the homepage's major promises; keep navigation, actions, descriptions, captions, and workflow details in Manrope.

**The Authored-Line Rule.** Preserve the two-line hero composition on desktop, but release the no-wrap constraint when space narrows so translation and accessibility win over the poster layout.

## Layout

The wide hero uses an asymmetric two-column grid inside a 1500px maximum: quiet message space on the left and a denser three-print wall on the right. Subsequent sections use a 1320px maximum, with 36px desktop gutters, alternating proof layouts, generous vertical intervals, and thin mauve rules to mark sequence without turning content into cards.

Above 1160px, all three hero prints form an offset wall. From 901px to 1160px, the copy and print wall compress, navigation links disappear, and the prints remain layered. At 900px and below, the offer leads in normal reading order and the three prints become a horizontal scroll-snap rail with 24px gutters; process steps and proof stories become single-column. At 560px and below, display sizes tighten, primary actions fill the available width, the language control hides, and the footer stacks.

**The Offer-Before-Evidence Rule.** Responsive reflow must keep the promise and App Store action before the screenshot proof in DOM and visual order.

**The Real-Image Rule.** Use semantic `figure`, `figcaption`, and `img` elements with localized alternative text. Do not bake marketing copy or frame labels into generated imagery.

## Elevation & Depth

The homepage is flat by default. Depth appears only where a surface is meant to feel physically printed: contact prints and proof frames receive deep, downward shadows, slight rotation, matte raster texture, and a dark tint layer. Navigation, workflow, privacy, and footer structure rely on tonal fields and one-pixel rules instead of generic card elevation.

### Shadow Vocabulary

- **Hero Contact Print** (`0 38px 80px rgba(0, 0, 0, .56)`): the three offset hero frames.
- **Proof Contact Print** (`0 44px 80px rgba(0, 0, 0, .54)`): larger evidence frames later in the page.
- **Primary Action** (`0 14px 34px rgba(142, 14, 46, .3)`): the default App Store action, deepening on hover.
- **Brand Icon** (`0 9px 24px rgba(39, 6, 14, .48)`): a compact tinted lift around the existing app icon.

The physical paper treatment uses the raster asset `public/textures/contact-sheet-paper.png`, overlaid with a translucent dark tint and sized at 390px. It belongs on contact-print surfaces only.

**The Paper-Only-Rises Rule.** Reserve deep shadows and rotation for physical screenshot prints; other homepage surfaces stay structurally flat.

## Shapes

The form language is precise and mildly softened. Screenshot imagery is clipped at the screenshot radius, its matte backing uses the contact-print radius, primary actions use a smaller action radius, and tiny language controls may use a full pill. Crop corners and triangles stay sharp enough to read as photographic registration marks.

**The One-Edge Rule.** Do not combine a structural border and a generic shadow on the same surface: use dusty-mauve rules for flat structure or a shadow for physical paper depth.

## Components

### App Store Buttons

- **Shape:** confidently softened action corners (`rounded.action`), with a smaller compact navigation variant (`rounded.compact-action`).
- **Primary:** Loop Pink field, pure-white Apple mark and label, 58px height, and direct external-link behavior.
- **Hover / Focus / Active:** brighten to Loop Pink Hover, lift by 2px, deepen the tinted shadow, and compress slightly when pressed. A visible 3px white outline sits 4px outside on keyboard focus.
- **Compact:** 42px high in the desktop navigation; below 900px, its text and arrow hide while the Apple mark remains.

### Language Control

- **Style:** a dusty-mauve one-pixel pill containing compact FR and EN choices.
- **State:** the current locale flips to Warm Ink on Night; below 560px the control hides to protect the primary action and brand.

### Contact Prints

- **Structure:** semantic figure, localized image, filename caption, frame counter, vertical frame label, crop corners, and registration triangles.
- **Surface:** Matte Paper plus the dedicated raster texture; the screenshot itself keeps a tighter internal radius.
- **Placement:** three individually offset and rotated prints in the desktop hero, then larger alternating proof prints further down the page.
- **Motion:** hero prints settle over 800ms using `cubic-bezier(.16, 1, .3, 1)`, staggered by 100ms. Scroll parallax writes only vertical translation, with per-frame amplitudes from 18px to 38px and requestAnimationFrame scheduling.
- **Reduced motion:** disable settling animations, parallax translation, smooth scrolling, state transitions, and button lift when `prefers-reduced-motion: reduce` is active.

### Workflow

- **Structure:** three numbered semantic articles connected by one authored SVG waveform.
- **Desktop:** three equal columns separated by single dusty-mauve rules.
- **Mobile:** one vertical sequence with horizontal separators; the same import → choose → replay order is preserved.

### Final CTA

- **Surface:** a deliberate full Loop Pink campaign field with a 16px radius on wide screens and square edges once it becomes edge-to-edge.
- **Action inversion:** the nested App Store button switches to Warm Ink on Night so it remains distinct from the field behind it.
- **Responsive behavior:** two columns on wide screens, then a vertically stacked full-width block at 900px and below.

**The Motion-Serves-Proof Rule.** Motion may help the screenshots settle into a contact sheet or drift subtly with scroll; it must never reorder content, block the CTA, or continue under reduced-motion preference.

## Do's and Don'ts

### Do:

- **Do** lead with the real app and keep the App Store action legible before the first fold.
- **Do** use Barlow Condensed for decisive homepage statements and Manrope for every explanatory or interactive layer.
- **Do** keep contact-print metadata semantic, localized where user-facing, and visually subordinate to the screenshots.
- **Do** preserve the desktop-to-mobile sequence: offer first, horizontally swipeable proof second, then linear explanation.
- **Do** use the dedicated matte paper raster only on screenshot contact-print surfaces.
- **Do** honor reduced-motion preference by removing settling, parallax, smooth scroll, transitions, and hover translation.

### Don't:

- **Don't** apply the homepage contact-sheet treatment to privacy, terms, or support pages.
- **Don't** replace real product screenshots with invented UI, composite renders, or text baked into imagery.
- **Don't** add testimonials, ratings, pricing claims, benchmarks, or other proof the product does not supply.
- **Don't** turn every section into a rounded card; most structure comes from space, tonal contrast, and one-pixel rules.
- **Don't** spread Loop Pink across secondary decoration until the primary App Store action loses hierarchy.
- **Don't** allow decorative motion to alter reading order or survive the reduced-motion fallback.
