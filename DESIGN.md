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

<!-- impeccable:design-map -->
Name: Rotsen Mark Acob - The Issued Set
Colors: primary: graphite #2b2b28; secondary: prussian #1f3a5f; tertiary: stamp #b4432f; neutral: vellum #f4f0e6; tertiary: trace #d9c98f
Fonts: Archivo (display, headline, title, body); Recursive (label, meta)
Type sizes: display clamp(2.25rem, 5.5vw, 4.5rem), headline clamp(2.25rem, 5.5vw, 4.5rem), title 1.125rem, body 1.125rem, label 0.6875rem, meta 0.75rem
Spacing: gutter 1rem, gutter-sm 1.5rem, gutter-lg 2rem, section 4rem, section-sm 5rem, sheet-gap 1.5rem
Radius: none 0, full 9999px
North Star: "The Issued Set"
Rules:
- The One Stamp Rule. Vermilion marks only approval, action or error.
- The Blueprint Ink Rule. Prussian blue is annotation ink: indexes, keys, dimensions, focus.
- The Two-Voice Rule. Archivo speaks in headings and actions; Recursive speaks in annotations.
Don't:
- Don't round corners (radius 0), except the callout bubble.
- Don't add shadows - depth comes from tonal surfaces and rules.
- Don't set paragraphs in prussian or vermilion.
- Don't use icons outside the drawn vocabulary (plus/minus, arrow, stamp marks) or emoji.
- Don't center blocks of copy or float cards off the grid.
Do:
- Do open every sheet with the same grammar: A-0N index, uppercase title, one meta line, hairline rule.
- Do keep the paper warm (vellum) and the grays warm (graphite); never a blue-gray neutral.
- Do use prussian only for annotation and focus, at 11-12px uppercase.
- Do save the vermilion stamp for approval, action and error moments.
- Do swap ink and ground in dark mode (graphite-950 ground, vellum ink) instead of merely dimming.
- Do left-align copy to the grid; measures stay near 52-65ch.
Components (10): Buttons, Navigation, Title Block, Primary Button, Outline Button, Text Field, Sheet Index Tab, Annotation Label, Approval Stamp, Project Plate
Full: .impeccable/design-full.md (read a section when you need its detail)
