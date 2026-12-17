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
    fontSize: 'clamp(2.25rem, 5.5vw, 4.5rem)'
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
    lineHeight: 1.375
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
  meta:
    fontFamily: 'Recursive, monospace'
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: '0.16em'
rounded:
  none: '0'
  full: '9999px'
spacing:
  gutter: '1rem'
  gutter-sm: '1.5rem'
  gutter-lg: '2rem'
  section: '4rem'
  section-sm: '5rem'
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
    padding: '0 0.5rem'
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
---

# Design System: Rotsen Mark Acob - The Issued Set

## Overview

**Creative North Star: "The Issued Set"**

The portfolio is an architect's drawing set issued for construction. Every section is a numbered sheet (A-00 cover, A-01 work, A-02 projects, A-03 record, A-04 notes, A-05 submittal), every project is a drawn plate, and the page is navigated like a drawing register. Nothing is decorated for decoration's sake: a line exists because it measures, separates or indexes something.

The material is vellum and graphite: a warm paper ground, hairline rules, prussian-blue dimension ink for metadata, and a single vermilion stamp reserved for approval, action and error. Title blocks carry the facts, callouts number the notes, and the whole set is fixed to a left-aligned grid like a sheet on a drafting table. Components are drawn plates and stamped fields - never rounded cards.

Dark mode is the same set printed on blue-black stock: the ground becomes graphite-950, the ink becomes vellum, and prussian and vermilion lighten to stay legible rather than changing role.

**Key Characteristics:**
- Square corners and hairline rules; no shadows anywhere.
- Uppercase display type against small monospaced annotation.
- Prussian blue for metadata, vermilion for the stamp, trace yellow for revision.
- Every block is a sheet: index, title, meta line, rule.

## Colors

A warm paper-and-ink palette with two inks and one approval color; saturation appears only in small, deliberate marks.

### Primary
- **Graphite Ink** (#2b2b28): body text, rules, filled buttons, the active tab fill. Graphite-950 (#141413) is the dark-mode ground; graphite-900 (#1c1c1a) is the dark plate surface.
- **Vellum Paper** (#f4f0e6): the light ground. Vellum-50 (#faf7f0) lifts plates off it; vellum-300 (#d9d0bb) is the dark-mode secondary text.

### Secondary
- **Prussian Dimension Ink** (#1f3a5f): sheet indexes, title-block keys, focus rings, and the hairline ticks on work-history list items. Prussian-300 (#9db4cd) carries it in dark mode.

### Tertiary
- **Stamp Vermilion** (#b4432f): the approval stamp, primary hover, invalid field borders and errors, field focus border, selection, and the project-rail progress fill. Stamp-300 (#e08a75) for dark mode.
- **Trace Yellow** (#d9c98f): revision marks, the dark-mode hover on filled buttons, dark field focus, theme-switch fill, and dark selection; trace-200 (#ece0b6) is its lighter step.

### Named Rules
**The One Stamp Rule.** Vermilion marks only approval, action or error. It never fills a large area or sets body text; its rarity is what makes it read as a stamp.

**The Blueprint Ink Rule.** Prussian blue is annotation ink: indexes, keys, dimensions, focus. It never carries a paragraph.

## Typography

**Display Font:** Archivo (with sans-serif fallback), used at 125% width on the cover name.
**Body Font:** Archivo (with sans-serif fallback).
**Label/Mono Font:** Recursive (with a system monospace fallback).

**Character:** A drafting-office pairing - uppercase Archivo for sheet titles (the cover name stretched to 125%, section titles at normal width), and narrow tracked monospace for everything a drafter would pencil in the margin. Uppercase is structure; the note face is annotation.

### Hierarchy
- **Display** (600, clamp(2.25rem, 5.5vw, 4.5rem), 0.92): the name on the cover sheet, at 125% stretch. The job title beneath it steps down to 0.42em at 100% width.
- **Headline** (600, clamp(2.25rem, 5.5vw, 4.5rem), 0.92): sheet titles - Selected Work, Projects, Work History, Testimonials, Contact.
- **Title** (600, 18px, 1.375): plate titles in the portfolio, projects and work history; the project rail titles step up to 20px uppercase.
- **Body** (400, 18px, 1.625): about copy and testimonial quotes; the submittal lead steps up to 20-24px. Measures stay around 52-65ch.
- **Label** (400, 11px, 0.16-0.18em uppercase): decorative annotation - sheet indexes (0.18em), title-block keys (0.16em) and stamps (0.18em); callout numerals use 11px with no tracking.
- **Meta** (400, 12px, 1.625, 0.16em uppercase): content-bearing annotation - dates, counts, field labels, captions and hints, in graphite-500 (vellum-300 in dark).

### Named Rules
**The Two-Voice Rule.** Archivo speaks in headings and actions; Recursive speaks in annotations. Never swap them.

## Layout

Containers center content with 16px gutters at base, 24px at sm and 32px at lg (the header uses 12px at base). The fixed header's top bar is 64px tall (80px at lg), with a 44px compact sheet-index row beneath it below lg - about 109px total - and the cover adds extra top padding to clear it; the cover opens with its own A-00 / Cover sheet row. Sheets A-01 through A-05 open with the shared head row - index, title, meta line - closed by a hairline rule, and carry `scroll-mt` so anchors clear the header. Sections breathe at 64-80px vertically. Reference is a 1440px desktop: the cover is a two-column grid (name/copy and elevation), the work sheet places its filter index in the sheet-head row opposite the title above a plate grid (1/2/3/4 columns at base/sm/lg/xl; up to six featured plates by default, expandable to all), the projects sheet is a horizontal snap rail (86/52/38% card widths at base/sm/lg), work history is a single column of sheets that stack sticky at lg, testimonials run 1/2/3 columns, and the submittal pairs the form with a 320px title block at lg. On 390px everything is one left-aligned column; the header carries a compact horizontal sheet index (code over short name) below lg, and the portfolio filter index opens from a "Filter index" button.

## Elevation & Depth

Flat by construction. There are no shadows in the system: depth is conveyed by tonal layering (vellum-50 plates on the vellum-100 ground, graphite-900 on graphite-950 in dark), by hairline rules at 15-40% ink, and by the dark overlay (graphite-950/95) behind the lightbox. At lg the footer controls float at the bottom edge as bordered 44px-tall controls - the Socials button (with its 240px distribution panel; icon-only over proof sections) and the square back-to-top button; on mobile the footer sits in flow. The sticky work-history sheets layer as they stack, scaling only the content column. The only apparent lift is a bordered sheet edge, not a shadow.

## Shapes

Right angles everywhere: radius 0 on buttons, fields, plates, stamps, panels, images and the square theme-switch track. The single exception is the circular callout bubble (32px, 1px current-color ring; 48px for testimonial monograms). Borders are 1px hairlines; 2px appears inside a stamp and on the form success panel. Stamps rotate -2deg, as if pressed by hand. Images are square-cornered and sit flush in square-cornered plates. The recurring silhouette is the ruled sheet: a header line, a body, and a title-block footer of stacked cells.

## Components

### Buttons
- **Shape:** square (radius 0), 1px border, 44px min-height, 12px/24px padding, 12px Archivo semibold uppercase with 0.16em tracking.
- **Primary:** filled graphite (#2b2b28) with vellum text; hover flips to the stamp vermilion. In dark mode the fill is vellum with graphite text, hovering to trace.
- **Hover / Focus:** background and border transition (150ms); focus-visible is a 2px prussian outline, 2px offset.
- **Secondary / Ghost:** transparent with graphite border and text; hover fills graphite with vellum text (in dark: vellum fill with graphite text).
- **Disabled:** wait cursor at 60% opacity while a form submits.

### Cards / Containers
- **Corner Style:** square.
- **Background:** vellum-50 plates on the vellum ground; graphite-900 on graphite-950 in dark.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px graphite-800 at 30% (vellum-100 at 25% in dark).
- **Padding:** plates carry no outer padding - a ruled header strip uses 12px/8px, the image sits flush, and the caption uses 12px/16px; title-block cells use 12px/8px. Captions are set in the annotation voice.

### Inputs / Fields
- **Style:** transparent background, 1px graphite border at 35%, square, Recursive at 16px, 12px/10px padding; labels are 12px `.meta` (e.g. "01 / Name"), hints are 12px Recursive graphite-500.
- **Focus:** border shifts to stamp vermilion (trace-300 in dark); the global 2px prussian focus-visible outline remains.
- **Error / Disabled:** invalid fields get a stamp-500 border (stamp-300 in dark) via `aria-invalid="true"`, with a 14px `.field-error` line below each field in stamp-500 (stamp-300 in dark); form-level status stays in a polite status line. Native disabled styles apply.

### Navigation
- **Style:** the sheet index in the fixed header. At lg+ each link is an uppercase 11px semibold Archivo label (tracking 0.12em, 0.16em from sm) with a 12px monospaced sheet code in graphite-600, separated by hairline right borders. The active state fills graphite with vellum text (inverted in dark), and the code inverts with it. The active section tracks via scroll-spy (`aria-current="true"`).
- **Compact:** below lg the index becomes an always-visible horizontal row of equal-width links, each with the sheet code over a short name and a 44px min-height; it scrolls horizontally when needed. There is no menu toggle.
- **Theme switch:** a 40x24px square track with a half-width square thumb; the label "Theme" uses `.meta`. The thumb slides across and turns trace-300 when checked; focus-visible draws the prussian outline.
- **Wordmark:** 36px logo mark plus the author name in 11px semibold uppercase with 0.16em tracking.

### Title Block
Stacked cells in a bordered grid (1px at 40% ink, 30% in dark; cells at 25%, 20% in dark): an 11px prussian key with 0.16em tracking over an 11px uppercase value with 0.12em tracking. Used for the cover facts and the submittal aside (Response, Email, Helpful details, From). It is the system's signature component - facts are always set as a title block, never as loose text.

### Portfolio Filter & Project Rail
- **Filter tabs:** 44px min-height, 12px Recursive uppercase with 0.14em tracking, transparent with a hairline hover border at 40%, active fill graphite/vellum (inverted in dark). Each tab shows an index, name and count; on small screens the index opens from a square plus/minus "Filter index" button.
- **Project rail:** horizontal snap rail with a right-edge fade mask; cards are 86/52/38% wide at base/sm/lg. A hairline progress bar carries a stamp-500 fill, beside a tabular counter and 44px square prev/next buttons. On small screens "Swipe to browse" is shown; the full list toggles below.

## Do's and Don'ts

### Do:
- **Do** open every sheet with the same grammar: A-0N index, uppercase title, one meta line, hairline rule.
- **Do** keep the paper warm (vellum) and the grays warm (graphite); never a blue-gray neutral.
- **Do** use prussian only for annotation and focus, at 11-12px uppercase.
- **Do** save the vermilion stamp for approval, action and error moments.
- **Do** swap ink and ground in dark mode (graphite-950 ground, vellum ink) instead of merely dimming.
- **Do** left-align copy to the grid; measures stay near 52-65ch.

### Don't:
- **Don't** round corners (radius 0), except the callout bubble.
- **Don't** add shadows - depth comes from tonal surfaces and rules.
- **Don't** set paragraphs in prussian or vermilion.
- **Don't** use icons outside the drawn vocabulary (plus/minus, arrow, stamp marks) or emoji.
- **Don't** center blocks of copy or float cards off the grid.
