---
name: Serene Habit Systems
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#43474d'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#73777d'
  outline-variant: '#c3c7cd'
  surface-tint: '#45617a'
  primary: '#16334a'
  on-primary: '#ffffff'
  primary-container: '#2e4a62'
  on-primary-container: '#9db9d5'
  inverse-primary: '#adcae6'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#462c07'
  on-tertiary: '#ffffff'
  tertiary-container: '#5f421c'
  on-tertiary-container: '#d8af80'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cde5ff'
  primary-fixed-dim: '#adcae6'
  on-primary-fixed: '#001d32'
  on-primary-fixed-variant: '#2d4961'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#e9bf8e'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#5e411b'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is centered on the intersection of productivity and psychological calm. Targeting high-performing professionals, the interface must evoke an emotional response of clarity and reliability. 

The style is **Modern Corporate Minimalism**. It prioritizes heavy whitespace to reduce cognitive load, allowing habit streaks and data visualizations to remain the focal point. The aesthetic avoids unnecessary decoration, relying instead on high-quality typography, precise alignments, and a sophisticated, subdued color palette to communicate premium quality and trustworthiness.

## Colors

The color palette is architected to balance focus with celebration.
- **Primary (Deep Indigo-Teal):** Used for navigation, primary actions, and branding elements. It provides a grounded, professional foundation.
- **Secondary (Emerald Green):** Reserved exclusively for positive feedback loops—habit completions, "streak" milestones, and growth indicators.
- **Neutral Scale:** A rigorous set of cool-toned greys. `F9FAFB` is the primary application background, while `FFFFFF` is used for cards to create subtle tonal layering.
- **Status Colors:** Use a muted amber for "skipped" habits and a soft red for "missed" targets, ensuring they do not overpower the calm nature of the dashboard.

## Typography

This design system utilizes a dual-font strategy. **Plus Jakarta Sans** is employed for headings to provide a modern, slightly rounded warmth that prevents the professional aesthetic from feeling sterile. **Inter** is used for all body copy, data points, and labels to ensure maximum legibility at small sizes, particularly within habit grids and charts.

Weight distinctions are critical: use `600` for titles to establish clear hierarchy against the `400` weight body text. For numerical data (streaks, percentages), use Inter with tabular-lining figures to ensure vertical alignment in lists.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop, centered within a 1200px container to maintain focus. A 12-column system is used, with cards typically spanning 3, 4, or 6 columns depending on the data density.

On mobile, the layout shifts to a single column with 16px side margins. The spacing rhythm is strictly based on 8px increments. "Generous padding" is a core principle—internal card padding should never drop below `24px` (stack-lg) to maintain the "calm" vibe. Use larger gaps between distinct habit categories to allow the eye to rest.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layers** combined with **Ambient Shadows**. 

The base background is the lightest grey (`#F9FAFB`). Interactive cards are white (`#FFFFFF`) with a very soft, diffused shadow: `0px 4px 20px rgba(0, 0, 0, 0.04)`. This creates a subtle "lift" without the harshness of traditional skeuomorphism. 

When a habit is completed, the card may transition to a 1px border of the secondary emerald color, but should not increase in elevation. High-elevation shadows (8px+ blur) are reserved strictly for modals and dropdown menus to separate them from the dashboard plane.

## Shapes

The design system uses a **Rounded** shape language to soften the professional tone. 
- **Standard Cards/Inputs:** 0.5rem (8px).
- **Large Container/Dashboard Sections:** 1rem (16px).
- **Interactive Elements (Buttons/Chips):** 0.5rem (8px) to maintain consistency with the cards they inhabit.

Avoid pill-shaped buttons to keep the UI looking structured and "SaaS-like" rather than "Consumer-Social."

## Components

- **Buttons:** Primary buttons use the deep indigo-teal with white text. Secondary buttons use a light grey stroke with primary text. No heavy gradients.
- **Habit Cards:** The centerpiece component. Features a large title, a "completion toggle" in the trailing position, and a mini sparkline chart for the last 7 days.
- **Completion Toggles:** Large (40px) circular hits. When inactive, they are a light grey ring. When active, they fill with emerald green and a white checkmark.
- **Input Fields:** Minimalist design with a 1px `#E5E7EB` border. Focus states transition the border to the primary indigo-teal with a subtle 2px outer glow.
- **Progress Rings:** Used for daily goals. Use a 4px stroke width. The "track" is a light neutral, and the "progress" is the primary indigo.
- **Status Chips:** Small labels for categories (e.g., "Health", "Work"). These use a subtle background tint of the category color with high-contrast text for accessibility.