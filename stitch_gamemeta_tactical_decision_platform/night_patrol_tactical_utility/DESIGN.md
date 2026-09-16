---
name: Night Patrol Tactical Utility
colors:
  surface: '#111317'
  surface-dim: '#111317'
  surface-bright: '#37393e'
  surface-container-lowest: '#0c0e12'
  surface-container-low: '#1a1c20'
  surface-container: '#1e2024'
  surface-container-high: '#282a2e'
  surface-container-highest: '#333539'
  on-surface: '#e2e2e8'
  on-surface-variant: '#d6c4b0'
  inverse-surface: '#e2e2e8'
  inverse-on-surface: '#2f3035'
  outline: '#9e8e7c'
  outline-variant: '#514536'
  surface-tint: '#ffb956'
  primary: '#ffc16c'
  on-primary: '#462b00'
  primary-container: '#e8a33d'
  on-primary-container: '#5f3c00'
  inverse-primary: '#835400'
  secondary: '#a9ccdd'
  on-secondary: '#103442'
  secondary-container: '#2c4d5c'
  on-secondary-container: '#9bbdce'
  tertiary: '#ffbcb2'
  on-tertiary: '#660604'
  tertiary-container: '#ff9384'
  on-tertiary-container: '#821d14'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffddb5'
  primary-fixed-dim: '#ffb956'
  on-primary-fixed: '#2a1800'
  on-primary-fixed-variant: '#643f00'
  secondary-fixed: '#c5e8f9'
  secondary-fixed-dim: '#a9ccdd'
  on-secondary-fixed: '#001f2a'
  on-secondary-fixed-variant: '#2a4b59'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4a9'
  on-tertiary-fixed: '#410000'
  on-tertiary-fixed-variant: '#872017'
  background: '#111317'
  on-background: '#e2e2e8'
  surface-variant: '#333539'
typography:
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 17px
    fontWeight: '500'
    lineHeight: 22px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.03em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 0.75rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style

This design system delivers a quiet, low-glare tactical field console engineered for mobile operations under cover of darkness. It evokes the atmosphere of a suburban neighborhood watch unit or perimeter patrol vehicle idling under distant streetlamps: disciplined, discreet, highly functional, and utilitarian. 

The aesthetic marries utilitarian telemetry with tactical restraint. It avoids sci-fi neon tropes, cyber-glows, or aggressive hyper-militarism. Instead, the interface mirrors a ruggedized physical field device—stark dark tones, mechanical hierarchy, hairline panel dividers, and zero superfluous ornamentation. 

Typography and iconography enforce a pragmatic, unpretentious tone: strict sentence case or lowercase only, absolutely no loud uppercase text or marketing title case. Every tap target and readout is optimized for one-handed operation under low-light ambient conditions, reducing night-vision degradation while maximizing legibility and rapid decision-making.

## Colors

The palette simulates high-contrast instrument readouts illuminated by monochromatic low-pressure sodium vapor lamps:

- **Base canvas (`#14161A`)**: Deep night charcoal; serves as the foundational floor to eliminate backlight spill and conserve battery.
- **Surface tier 1 (`#181B20`)**: Recessed structural cards, headers, and section containers.
- **Surface tier 2 (`#1F232A`)**: Raised interactive targets, active modules, and segmented toggle trays.
- **Primary action / status (`#E8A33D`)**: Sodium-lamp amber. Used exclusively for critical calls to action, active tracking beacons, and affirmative status indicators.
- **Secondary / selection (`#4A6B7A`)**: Muted fog-blue. Used for selected states, passive filters, perimeter indicators, and calm confirmations.
- **Alert / warning (`#C24B3D`)**: Desaturated rust-red. Reserved strictly for hazardous breaches, critical system exceptions, and emergency overrides.
- **Text primary (`#EDEAE2`)**: Warm chalky off-white for maximum legibility without harsh glare.
- **Text secondary / muted dividers (`#6B6862`)**: Weathered brown-gray for metadata, timestamps, non-critical keys, and secondary structure.
- **Structural borders**: Crisp, hairline strokes using `#2B2F38` for secondary panel separation and `#393E4A` for interactive element outlines.

## Typography

Typography functions as an instrumental readout. Headlines, data metrics, serial codes, timestamps, and micro-tags utilize Space Grotesk for its mechanical, tabular cadence. Long-form observation notes, body copy, descriptions, and functional input values rely on Inter for neutral, high-density legibility.

Formatting rules are non-negotiable:
- Strictly lowercase or sentence case.
- Never use ALL CAPS, even for abbreviations or system labels (e.g., use `gps lock: active`, `unit 04`, `sector b`, not `GPS LOCK`).
- Never use Title Case for headers or button labels.
- Tabular figures are enforced for all numerals to ensure rapid vertical scanning of timestamps and incident coordinate logs.

## Layout & Spacing

Designed primarily for mobile portrait orientation (baseline 390x844 viewport), the layout implements a tight 4-column fluid mobile grid with 12px gutters and 16px lateral edge margins.

Key layout principles:
- **One-handed thumb zone**: Critical actions, incident logging triggers, and bottom sheet panels are anchored in the bottom 40% of the viewport. Top areas are reserved for passive telemetry and situational context.
- **Touch clearance**: Interactive nodes conform to a strict minimum height of 48px to 52px to accommodate field use with gloved or wet hands.
- **Rhythm & stacking**: Internal card padding sticks strictly to `space-md` (12px) or `space-lg` (16px). Micro-stacking between related data keys and values uses `space-xs` (4px).
- **Edge protection**: Fixed top/bottom system bars respect native hardware safe areas with 12px buffer padding.

## Elevation & Depth

This system avoids drop shadows, atmospheric blurs, and glassmorphism. Depth is achieved purely through layered tonal planes and hairline outlines:

- **Level 0 (Canvas Base)**: `#14161A` background.
- **Level 1 (Surface Panels & Cards)**: `#181B20` surrounded by a 1px solid hairline border in `#2B2F38`.
- **Level 2 (Active Modules & Inputs)**: `#1F232A` framed by a 1px border in `#393E4A`.
- **State Changes**: Rather than elevating with shadows on touch/press, elements respond via instantaneous fill shifts (e.g., surface shifting to `#2B2F38`) or outline color swaps to `#E8A33D` or `#4A6B7A`.
- **Dividers**: Sub-panel separators utilize a 0.5px to 1px rule rendered in `#2B2F38`. No gradients or glowing drop-lines are permitted.

## Shapes

The interface geometry uses a consistent 12px to 14px corner radius. This delivers an ergonomic, field-ready instrument tactile quality without appearing playful or bubbly.

- **Standard Cards, Panels & Modals**: 14px corner radius.
- **Inputs, Buttons, and Select Trays**: 12px corner radius.
- **Status Tags, Micro-Chips & Badges**: 8px corner radius.
- Fully circular pill shapes are disallowed to maintain the structured, industrial equipment feel.

## Components

### Buttons
- **Primary action**: Background `#E8A33D`, text `#14161A`, font Space Grotesk medium, height 50px, border-radius 12px. No borders or shadows. Active press shifts background to `#D4902F`.
- **Secondary action**: Background `#1F232A`, text `#EDEAE2`, 1px border `#393E4A`, height 50px, border-radius 12px. Active press shifts surface to `#2B2F38`.
- **Alert action**: Background `#C24B3D`, text `#EDEAE2`, height 50px, border-radius 12px. Used exclusively for abort/alert sequences.
- **Text styling**: Sentence case or all-lowercase only (e.g., `submit report`, `confirm sector check`).

### Chips & Status Tags
- **Passive tag**: Background `#181B20`, border 1px `#2B2F38`, text `#6B6862`, font Space Grotesk regular (12px), height 28px, border-radius 8px.
- **Active filter / selection tag**: Background `#4A6B7A` at 20% opacity, border 1px `#4A6B7A`, text `#EDEAE2`.
- **Hazard badge**: Background `#C24B3D` at 20% opacity, border 1px `#C24B3D`, text `#C24B3D`.

### Lists & Activity Logs
- Structured list items sit on `#181B20` with a 1px `#2B2F38` bottom boundary or card container.
- Timestamp on the left (Space Grotesk, 12px, tabular numbers, `#6B6862`), event narrative on the right (Inter, 14px, `#EDEAE2`).
- Touch states flash `#1F232A` with zero scale animation.

### Checkboxes & Segmented Controls
- **Segmented pickers**: Container `#181B20` with 1px `#2B2F38` border; active segment `#4A6B7A` with text `#EDEAE2`, inactive segment text `#6B6862`. Height 44px.
- **Checkboxes**: 22x22px square with 4px corner radius. Inactive: border 1.5px `#393E4A`, background transparent. Checked: background `#E8A33D`, border `#E8A33D`, checkmark glyph `#14161A`.

### Input Fields
- Height 50px, surface `#181B20`, border 1px `#2B2F38`, border-radius 12px.
- Input text `#EDEAE2` (Inter 14px). Placeholder `#6B6862`.
- Focused state: border changes to 1px `#E8A33D`. No outer glow or halo.
- Field labels: Placed strictly above the input in Space Grotesk 12px `#6B6862`, sentence case (e.g., `incident location notes`).

### Cards & Telemetry Panels
- Container: Background `#181B20`, border 1px `#2B2F38`, radius 14px, internal padding 16px.
- Header row contains panel label in Space Grotesk 12px `#6B6862` alongside a localized status dot (6px solid circle in `#E8A33D` or `#4A6B7A`).

### Field Decision Action Sheet
- Modal surface `#181B20` docked to the bottom viewport with a top 1px border `#393E4A` and 14px top corner radii.
- Includes a direct 2-option stack (Primary amber button above, secondary ghost/dark button below), spaced with 8px gaps, designed for rapid index/thumb resolution.