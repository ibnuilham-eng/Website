---
name: "BEM Fapet UB — Samasta Aksa"
description: "Warm, editorial, and bold student-government web design system for BEM Fakultas Peternakan Universitas Brawijaya (Kabinet Samasta Aksa), uniting deep crimson, warm gold, and royal navy on a light cream canvas."
---

## Overview

The **Samasta Aksa** design system represents the official digital presence of **BEM Fakultas Peternakan Universitas Brawijaya (BEM Fapet UB) 2026**. Inspired by modern editorial campus portals, it pairs a warm cream canvas with a bold, tactile centerpiece card, pill-shaped navigation, and expressive typography.

The visual personality is **warm, sincere, and energetic**—balancing institutional credibility with student-led dynamism. Generous negative space, soft ambient shadows, and crisp pill geometry keep the interface approachable and scannable across desktop and mobile viewports.

## Colors

The palette anchors on the three official cabinet brand colors from *Callor Pallet*: **Brand Crimson** (`#933735`), **Brand Gold** (`#d3be51`), and **Brand Navy** (`#2f3c84`), supported by WCAG AA-compliant semantic roles for light and dark surfaces.

- **Brand Crimson (`#933735`):** Primary institutional anchor used for the Samasta Aksa wordmark, key borders, and high-emphasis accents.
- **Brand Gold (`#d3be51`):** Warm celebratory accent used for the pill navigation bar, active highlights, and decorative bars.
- **Brand Navy (`#2f3c84`):** Secondary structural accent used for tagline emphasis, headings, and interactive links.
- **Cream Canvas (`#FFF9EE`):** Warm light-mode page background that softens contrast and frames the elevated white hero card.

```yaml
colors:
  brand-gold: "#d3be51"
  brand-crimson: "#933735"
  brand-navy: "#2f3c84"
  cream-canvas: "#FFF9EE"
  light:
    primary: "#742020"
    on-primary: "#FFFFFF"
    primary-container: "#933735"
    on-primary-container: "#FFBAB5"
    secondary: "#6D5E00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FAE371"
    on-secondary-container: "#393000"
    tertiary: "#2B3880"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#435099"
    on-tertiary-container: "#C0C8FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF9EE"
    on-background: "#231918"
    surface: "#FFFDF9"
    surface-dim: "#E8D6D4"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF0EF"
    surface-container: "#FDEAE8"
    surface-container-high: "#F7E4E2"
    surface-container-highest: "#F1DEDD"
    on-surface: "#231918"
    surface-variant: "#F9DCD9"
    on-surface-variant: "#564241"
    outline: "#897270"
    outline-variant: "#DCC0BE"
    inverse-surface: "#392E2D"
    inverse-on-surface: "#FFEDEB"
    inverse-primary: "#FFB3AE"
  dark:
    primary: "#FFB3AE"
    on-primary: "#611114"
    primary-container: "#933735"
    on-primary-container: "#FFBAB5"
    secondary: "#DCC759"
    on-secondary: "#393000"
    secondary-container: "#837200"
    on-secondary-container: "#FFF8E6"
    tertiary: "#BAC3FF"
    on-tertiary: "#1B2971"
    tertiary-container: "#435099"
    on-tertiary-container: "#C0C8FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1A1110"
    on-background: "#F1DEDD"
    surface: "#1A1110"
    surface-dim: "#1A1110"
    surface-bright: "#423636"
    surface-container-lowest: "#150C0B"
    surface-container-low: "#231918"
    surface-container: "#271D1C"
    surface-container-high: "#322727"
    surface-container-highest: "#3D3231"
    on-surface: "#F1DEDD"
    surface-variant: "#564241"
    on-surface-variant: "#DCC0BE"
    outline: "#A48B89"
    outline-variant: "#564241"
    inverse-surface: "#F1DEDD"
    inverse-on-surface: "#392E2D"
    inverse-primary: "#9E3F3D"
```

## Typography

**Mulish** anchors display headlines and navigation labels with geometric clarity, paired with **Instrument Sans** for body copy and **Spline Sans Mono** for metadata, dates, and code badges. Every display level larger than 32px provides a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 24px
    fontWeight: 800
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Mulish"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Mulish"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Mulish"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.4px
  label-md:
    fontFamily: "Mulish"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop layouts use a centered max-width container (`1280px`) with generous horizontal breathing room (`32px`–`48px` page padding) so the floating pill navbar and centerpiece hero card sit comfortably within the viewport. Below `768px`, multi-column grids collapse to a single column and navigation collapses into a compact menu trigger.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Depth is conveyed through **soft ambient shadows** paired with subtle warm borders (`outline-variant`). The main hero card floats above the cream canvas with a diffused warm shadow, while the active pill in the navigation bar uses a crisp elevated white pill surface (`surface-bright`) with a subtle drop shadow.

## Shapes

The system favors **generous pill and rounded-card geometry**: `full` (`9999px`) for the top navigation bar, active nav pills, and action buttons; `xl` (`28px`) for the signature hero showcase card; and `lg` (`16px`) for secondary content cards.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and responsive. Navigation pills, buttons, and card hover states transition color and transform smoothly without shifting layout geometry.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is written in clear, inspiring **Bahasa Indonesia** suitable for university student governance:

- **Tone:** Inclusive, energetic, and grounded (*"Menyatukan yang berbeda, menguatkan yang bersama, untuk Peternakan Brawijaya"*).
- **Navigation Labels:** Uppercase short labels (`BERANDA`, `PROFIL`, `STRUKTUR`, `LEMBAGA`, `BERITA ACARA`, `INFORMASI`, `LAYANAN`, `OPEN RECRUITMENT`, `WALL OF STARS`).
- **Actions:** Verb-led labels such as `Jelajahi Profil`, `Lihat Layanan`, `Daftar Sekarang`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
