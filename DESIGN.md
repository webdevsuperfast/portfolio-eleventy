---
name: Rotsen Mark Acob - The Issued Set
description: Portfolio design system drawn as an architect's drawing set issued for construction.
colors:
  vellum: '#f4f0e6'
  vellum-50: '#faf7f0'
  vellum-300: '#d9d0bb'
  graphite: '#2b2b28'
  graphite-500: '#6b675e'
  graphite-900: '#1c1c1a'
  graphite-950: '#141413'
  prussian: '#1f3a5f'
  prussian-300: '#9db4cd'
  stamp: '#b4432f'
  stamp-300: '#e08a75'
  trace: '#d9c98f'
  trace-200: '#ece0b6'
typography:
  display:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(2.75rem, 9vw, 6rem)'
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: '-0.015em'
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(2.25rem, 5.5vw, 4.5rem)'
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: '-0.015em'
  title:
    fontFamily: 'Archivo, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: 'Archivo, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: 'Recursive, monospace'
    fontSize: '0.6875rem'
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: '0.16em'
rounded:
  none: '0'
  full: '9999px'
spacing:
  gutter: '1.5rem'
  section: '4rem'
  sheet-gap: '1.5rem'
components:
  button-outline:
    backgroundColor: 'transparent'
    textColor: '{colors.graphite}'
    rounded: '{rounded.none}'
    padding: '0.75rem 1.5rem'
    height: '2.75rem'
  button-outline-hover:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.vellum}'
  button-solid:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.vellum}'
    rounded: '{rounded.none}'
    padding: '0.75rem 1.5rem'
    height: '2.75rem'
  button-solid-hover:
    backgroundColor: '{colors.stamp}'
    textColor: '{colors.vellum}'
  field:
    backgroundColor: 'transparent'
    textColor: '{colors.graphite}'
    rounded: '{rounded.none}'
    padding: '0.625rem 0.75rem'
    width: '100%'
  nav-tab:
    backgroundColor: 'transparent'
    textColor: '{colors.graphite}'
    rounded: '{rounded.none}'
    padding: '0.25rem 0.5rem'
  nav-tab-active:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.vellum}'
  stamp:
    backgroundColor: 'transparent'
    textColor: '{colors.stamp}'
    rounded: '{rounded.none}'
    padding: '0.25rem 0.625rem'
  plate:
    backgroundColor: '{colors.vellum-50}'
    rounded: '{rounded.none}'
    padding: '1rem'
---

# Design System: Rotsen Mark Acob - The Issued Set

## Overview

**Creative North Star: "The Issued Set"**

The portfolio is an architect's drawing set issued for construction. Every section is a numbered sheet (A-00 cover, A-01 work, A-02 field notes, A-03 submittal), every project is a drawn plate, and the page is navigated like a drawing register. Nothing is decorated for decoration's sake: a line exists because it measures, separates or indexes something.

The material is vellum and graphite: a warm paper ground, hairline rules, prussian-blue dimension ink for metadata, and a single vermilion stamp reserved for approval, action and error. Title blocks carry the facts, callouts number the notes, and the whole set is fixed to a left-aligned grid like a sheet on a drafting table. Components are drawn plates and stamped fields - never rounded cards.

Dark mode is the same set printed on blue-black stock: the ground becomes graphite-950, the ink becomes vellum, and prussian and vermilion lighten to stay legible rather than changing role.

**Key Characteristics:**
- Square corners and hairline rules; no shadows anywhere.
- Uppercase condensed display type against small monospaced annotation.
- Prussian blue for metadata, vermilion for the stamp, trace yellow for revision.
- Every block is a sheet: index, title, meta line, rule.

## Colors

A warm paper-and-ink palette with two inks and one approval color; saturation appears only in small, deliberate marks.

### Primary
- **Graphite Ink** (#2b2b28): body text, rules, filled buttons, the active tab fill. Graphite-950 (#141413) is the dark-mode ground; graphite-900 (#1c1c1a) is the dark plate surface.
- **Vellum Paper** (#f4f0e6): the light ground. Vellum-50 (#faf7f0) lifts plates and buttons off it; vellum-300 (#d9d0bb) is the dark-mode secondary text.

### Secondary
- **Prussian Dimension Ink** (#1f3a5f): sheet indexes, title-block keys, figure labels, focus rings. Prussian-300 (#9db4cd) carries it in dark mode.

### Tertiary
- **Stamp Vermilion** (#b4432f): the approval stamp, primary hover, focus border on fields, selection. Stamp-300 (#e08a75) for dark mode.
- **Trace Yellow** (#d9c98f): revision marks and the dark-mode hover on filled buttons; trace-200 (#ece0b6) is its light step.

### Named Rules
**The One Stamp Rule.** Vermilion marks only approval, action or error. It never fills a large area or sets body text; its rarity is what makes it read as a stamp.

**The Blueprint Ink Rule.** Prussian blue is annotation ink: indexes, keys, dimensions, focus. It never carries a paragraph.

## Typography

**Display Font:** Archivo (with sans-serif fallback), used at 125% width on the hero.
**Body Font:** Archivo (with sans-serif fallback).
**Label/Mono Font:** Recursive (with a system monospace fallback).

**Character:** A drafting-office pairing - wide uppercase Archivo for the sheet titles, narrow tracked monospace for everything a drafter would pencil in the margin. Uppercase is structure; the note face is annotation.

### Hierarchy
- **Display** (600, clamp(2.75rem, 9vw, 6rem), 0.92): the name on the cover sheet, at 125% stretch.
- **Headline** (600, clamp(2.25rem, 5.5vw, 4.5rem), 0.92): sheet titles - Selected Work, Field Notes, Submittal.
- **Title** (600, 18px, 1.3): plate titles and the success heading.
- **Body** (400, 18px, 1.625): about copy, project proof, testimonial quotes, capped near 65-75ch.
- **Label** (400, 11px, 1.625, 0.16em uppercase): meta lines, field labels, title-block content. The smallest annotations step down to 9-10px.

### Named Rules
**The Two-Voice Rule.** Archivo speaks in headings and actions; Recursive speaks in annotations. Never swap them.

## Layout

A 1536px-max container with 16/24/32px gutters (sm/lg). The header is fixed (64px, 80px at lg) over a stack of sheets; each sheet opens with a head row - index, title, meta line - closed by a hairline rule, and carries `scroll-mt` so anchors clear the header. Sections breathe at 64-80px vertically. Reference is a 1440px desktop: the cover is a two-column grid (name and elevation), the work sheet runs a filter index beside a plate grid (2-up at sm, 3-up at lg), the submittal pairs the form with a 320px title block at lg. On 390px everything is one left-aligned column; the mobile navigation and filter index are hidden behind toggles until opened.

## Elevation & Depth

Flat by construction. There are no shadows in the system: depth is conveyed by tonal layering (vellum-50 plates on the vellum-100 ground, graphite-900 on graphite-950 in dark), by hairline rules at 20-40% ink, and by the dark overlay (graphite-950/95) behind the lightbox. The only apparent "lift" is the floating distribution tab, which is a bordered sheet edge, not a shadow.

## Shapes

Right angles everywhere: radius 0 on buttons, fields, plates, stamps, panels and images. The two deliberate exceptions are the circular callout bubble (32px, 1px current-color ring) and the pill theme switch. Borders are 1px hairlines; 2px appears only inside a stamp. Stamps rotate -2deg, as if pressed by hand. Images are square-cornered and sit in square-cornered plates. The recurring silhouette is the ruled sheet: a header line, a body, and a title-block footer of stacked cells.

## Components

### Buttons
- **Shape:** square (radius 0), 1px border, 44px tall.
- **Primary:** filled graphite (#2b2b28) with vellum text; hover flips to the stamp vermilion. In dark mode the fill is vellum with graphite text, hovering to trace.
- **Hover / Focus:** background and border transition (150ms); focus-visible is a 2px prussian outline, 2px offset.
- **Secondary / Ghost:** transparent with graphite border and text; hover fills graphite with vellum text.
- **Disabled:** wait cursor at 60% opacity while a form submits.

### Cards / Containers
- **Corner Style:** square.
- **Background:** vellum-50 plates on the vellum ground; graphite-900 on graphite-950 in dark.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px graphite-800 at 30% (vellum-100 at 25% in dark).
- **Internal Padding:** 16px, with the caption set in the annotation voice.

### Inputs / Fields
- **Style:** transparent background, 1px graphite border at 35%, square, Recursive at 16px, 10px/12px padding.
- **Focus:** border shifts to stamp vermilion (trace in dark), outline removed in favor of the border.
- **Error / Disabled:** errors are announced in the vermilion status line below the form, not painted on fields; native disabled styles apply.

### Navigation
- **Style:** the sheet index - uppercase 11px tracked labels in prussian, each a tab with hover border and an active state filled graphite (vellum in dark). The fixed header keeps the wordmark and the index on one line; below lg the index collapses into a Menu toggle.
- **States:** `aria-current="page"` tracks the section in view via the scroll-spy; hover reveals the hairline frame.

### Title Block
Stacked cells in a bordered grid: a 9px prussian key over a 10px uppercase value (Response, Email, Attachments, Issued by). Used for the submittal facts and the sheet footer. It is the system's signature component - facts are always set as a title block, never as loose text.

## Do's and Don'ts

### Do:
- **Do** open every sheet with the same grammar: A-0N index, uppercase title, one meta line, hairline rule.
- **Do** keep the paper warm (vellum) and the grays warm (graphite); never a blue-gray neutral.
- **Do** use prussian only for annotation and focus, at 9-11px uppercase.
- **Do** save the vermilion stamp for approval, action and error moments.
- **Do** swap ink and ground in dark mode (graphite-950 ground, vellum ink) instead of merely dimming.
- **Do** left-align copy to the grid; measures stay near 65-75ch.

### Don't:
- **Don't** round corners (radius 0), except the callout bubble and the theme switch.
- **Don't** add shadows - depth comes from tonal surfaces and rules.
- **Don't** set paragraphs in prussian or vermilion.
- **Don't** use icons outside the drawn vocabulary (plus/minus, arrow, stamp marks) or emoji.
- **Don't** center blocks of copy or float cards off the grid.
