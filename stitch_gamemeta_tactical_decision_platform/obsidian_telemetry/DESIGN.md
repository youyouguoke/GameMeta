---
name: Obsidian Telemetry
colors:
  surface: '#111317'
  surface-dim: '#111317'
  surface-bright: '#37393d'
  surface-container-lowest: '#0c0e11'
  surface-container-low: '#1a1c1f'
  surface-container: '#1e2023'
  surface-container-high: '#282a2d'
  surface-container-highest: '#333538'
  on-surface: '#e2e2e6'
  on-surface-variant: '#bdc8d1'
  inverse-surface: '#e2e2e6'
  inverse-on-surface: '#2f3034'
  outline: '#87929a'
  outline-variant: '#3e484f'
  surface-tint: '#7bd0ff'
  primary: '#8ed5ff'
  on-primary: '#00354a'
  primary-container: '#38bdf8'
  on-primary-container: '#004965'
  inverse-primary: '#00668a'
  secondary: '#45dfa4'
  on-secondary: '#003825'
  secondary-container: '#00bd85'
  on-secondary-container: '#00452e'
  tertiary: '#c5c9ff'
  on-tertiary: '#131e8c'
  tertiary-container: '#a3abff'
  on-tertiary-container: '#2c37a0'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c4e7ff'
  primary-fixed-dim: '#7bd0ff'
  on-primary-fixed: '#001e2c'
  on-primary-fixed-variant: '#004c69'
  secondary-fixed: '#68fcbf'
  secondary-fixed-dim: '#45dfa4'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#005137'
  tertiary-fixed: '#e0e0ff'
  tertiary-fixed-dim: '#bdc2ff'
  on-tertiary-fixed: '#000767'
  on-tertiary-fixed-variant: '#2f3aa3'
  background: '#111317'
  on-background: '#e2e2e6'
  surface-variant: '#333538'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Geist
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.04em
  data-metric:
    fontFamily: JetBrains Mono
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system delivers an austere, surgical decision-intelligence environment for asymmetric survival and horror game analysts, competitive teams, and systems designers. It strips away all genre cliches—blood spatters, distressed distressing, saturated crimson, and theatrical neon—replacing them with an editorial command-line aesthetic, quiet institutional gravity, and dense analytical clarity.

The visual language combines **Minimalism** with **High-Precision Technical Modernism**. Surfaces emulate calibrated radar monitors, high-frequency intelligence suites, and clinical laboratory terminals. The interface invites focused strategic contemplation: cold slate undertones, balanced negative space, razor-thin structural framing, and calm, non-vibrating status indications that preserve low-light night-vision ergonomics during extended analysis sessions.

## Colors

The palette operates under an uncompromising dark-first paradigm built on low-excitation blue-grey charcoals. Color is applied as an informational vector rather than decoration:

- **Canvas & Surfaces:**
  - Base Ground: `#0B0D10` (near-black charcoal canvas with a 0.5% blue bias to eliminate OLED smearing).
  - Layer 1 Surface: `#11151A` (cards, sidebars, base panels).
  - Layer 2 Elevated Surface: `#171C22` (interactive hover states, dropdown menus, modal sheets).
  - Layer 3 Overlay Surface: `#1E242C` (tooltips, active focus rows, floating HUDs).

- **Structural Outlines:**
  - Ghost Border: `#252B33` (crisp 1px baseline structural boundary).
  - Strong Border: `#343C46` (active states, selected cards, focus demarcations).

- **Typography & Content Hierarchy:**
  - Primary Text: `#F1F3F5` (high-clarity off-white; avoids optical vibration).
  - Secondary Text: `#A5ADB7` (metadata, table headers, inactive labels).
  - Muted Text: `#6F7883` (disabled states, keyboard shortcuts, structural axis markers).

- **Accents & Telemetry:**
  - Primary Accent (Signal Cyan): `#38BDF8` used exclusively for critical interaction targets, active data filters, and focal path nodes.
  - Telemetry Positive / Safe: `#34D399` (muted emerald tint for survival probability and positive EV).
  - Telemetry Anomaly / Threat: `#F59E0B` (amber tone, reserving red strictly for fatal compile/data errors, avoiding genre gore cliches).

## Typography

Typography establishes an editorial balance between architectural purity and quantitative rigor:

- **Primary Interface (Geist):** Handles all narrative framing, analytical headers, system actions, and instructional body copy. Negative letter-spacing scales with headline size to preserve visual tension and modern precision.
- **Data & Telemetry Engine (JetBrains Mono):** Dedicated to computational readouts, odds calculation, coordinate metrics, patch version numbers, and metadata badges. Uses tabular lining figures (`tnum`) by default across all numerical displays to prevent layout jitter during live-feed recalculations.
- **Editorial Pacing:** Paragraphs prioritize wide line-heights (`1.5` to `1.6`) against constrained measure (max 65 characters) to ensure fatigue-free parsing of dense rule sets and meta-balance breakdowns.

## Layout & Spacing

The structural layout enforces disciplined restraint through a strict maximum content envelope:

- **Desktop Framework:** All core views center inside a strictly enforced `max-width: 1120px` desktop container. The layout relies on an asymmetric 12-column grid system paired with `1.25rem` (20px) gutters and `2rem` (32px) margins.
- **Mobile & Tablet Reflow:**
  - Tablet (`< 1024px`): Collapses into an 8-column layout; lateral margins scale down to `1.5rem` (24px).
  - Mobile (`< 640px`): Shifts to a 4-column stack; outer canvas margins compress to `1rem` (16px) with `0.75rem` (12px) gutters. Analytical charts convert from side-by-side matrices to vertically nested accordion dossiers.
- **Component Rhythm:** Interior padding consistently uses `space-md` (16px) for compact data modules and `space-lg` (24px) for master card containers. Information grouping uses tight `space-xs` (4px) pairing between metric values and their micro-labels to maintain structural cohesion.

## Elevation & Depth

Visual hierarchy is maintained through **Tonal Layering** and **Low-Contrast Outlines** rather than diffuse drop shadows:

- **Zero-Shadow Philosophy:** Soft, blurry shadows are discarded. Depth is signaled exclusively via background surface value steps (`#0B0D10` base $\rightarrow$ `#11151A` card $\rightarrow$ `#171C22` panel) and crisp 1px borders.
- **Border Hierarchy:**
  - Base Boundary: `1px solid #252B33` delineates structural edges.
  - Interaction Elevation: Interactive states do not lift along the Z-axis; they illuminate their boundary to `1px solid #343C46` or the muted accent border `#38BDF8/40`.
- **Modals & Overlays:** Floating inspection modules employ `#171C22` backed by a sharp, directional edge occlusion: `box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.8)` paired with an active boundary border `1px solid #343C46`.

## Shapes

The geometric architecture uses precision-curved contours:

- **Standard Containers:** Cards, data monitors, and modular panels feature `12px` border-radii (`rounded-lg`), softening the industrial edges while maintaining a disciplined, modern presence.
- **Micro-Controls:** Action buttons, search inputs, tags, and badge indicators use `8px` (`rounded`) corner styling to preserve a crisp mechanical feel.
- **Nested Ratio Rule:** Inner elements always maintain a radius proportional to their parent container (e.g., a `12px` outer card holds nested status segments with `6px` to `8px` corners) to avoid optical friction.

## Components

### Buttons
- **Primary:** Solid `#38BDF8` background with `#0B0D10` bold text. Minimalist, no drop shadow, transitions to `#7DD3FC` on hover. Disabled states drop to `#171C22` background with `#6F7883` text.
- **Secondary:** Surface `#11151A`, border `1px solid #252B33`, text `#F1F3F5`. On hover, the surface shifts to `#171C22` and the border to `#343C46`.
- **Ghost / Utility:** Transparent fill, `#A5ADB7` text, shifting to `#F1F3F5` with a `#171C22` fill on hover.

### Badges & Chips
- **Telemetry Indicators:** Height fixed at 22px. JetBrains Mono font at 11px uppercase.
- **Style:** Background `#171C22`, border `1px solid #252B33`, text `#A5ADB7`. Accent variants feature a subtle 2px dot indicator with accent glow (e.g., `#38BDF8` dot for Killer Meta; `#34D399` dot for Survivor Win Vector) rather than solid saturated fills.

### Input Fields & Selectors
- **Input Ground:** `#11151A` surface with `1px solid #252B33` border.
- **Text & Placeholder:** Input value in `#F1F3F5`; placeholder in `#6F7883`.
- **Focus Mode:** Border shifts to `#38BDF8`, accompanied by an inner ring of `1px solid rgba(56, 189, 248, 0.2)`. Zero diffuse blur.

### Selection Controls (Checkboxes & Radios)
- **Checkboxes:** 16x16px squares with 3px border radius. Unselected: `#11151A` with `#252B33` border. Selected: `#38BDF8` fill with `#0B0D10` check vector.
- **Radio Buttons:** 16x16px circles. Active state contains an interior 6px solid `#38BDF8` dot with no ambient illumination.

### Tactical Step Indicators
- **Process Chains:** Horizontal timeline with thin 1px `#252B33` connectors. Inactive steps render as hollow circles (`#11151A` fill, `#252B33` border) with secondary labels. Active steps highlight with `#38BDF8` text, an illuminated border, and a numerical index in JetBrains Mono.

### Cards & Analytical Panels
- **Layout:** Contained within `#11151A` backings and framed by `1px solid #252B33`. 
- **Header Blocks:** Subtly demarcated with a bottom border `1px solid #1E242C`, separating telemetry headers from data visualization feeds.

### Data Tables & Matrix Views
- **Rows:** Alternating rows remain unstriped; separation relies on `1px solid #171C22` bottom border lines.
- **Header Rows:** `#A5ADB7` labels in 11px JetBrains Mono uppercase with `letter-spacing: 0.05em`.
- **Hover State:** Entire row lights to `#171C22` smoothly over 150ms.