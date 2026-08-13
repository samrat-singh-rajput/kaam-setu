---
name: Setu Modern Heritage
colors:
  surface: '#f9f9ff'
  surface-dim: '#d9d9e1'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3fa'
  surface-container: '#ededf5'
  surface-container-high: '#e7e8ef'
  surface-container-highest: '#e2e2e9'
  on-surface: '#191c21'
  on-surface-variant: '#424751'
  inverse-surface: '#2e3036'
  inverse-on-surface: '#f0f0f8'
  outline: '#737783'
  outline-variant: '#c2c6d3'
  surface-tint: '#255dad'
  primary: '#00346f'
  on-primary: '#ffffff'
  primary-container: '#004a99'
  on-primary-container: '#9bbdff'
  inverse-primary: '#abc7ff'
  secondary: '#994700'
  on-secondary: '#ffffff'
  secondary-container: '#fb7800'
  on-secondary-container: '#592600'
  tertiary: '#003e1c'
  on-tertiary: '#ffffff'
  tertiary-container: '#00582a'
  on-tertiary-container: '#69d187'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#abc7ff'
  on-primary-fixed: '#001b3f'
  on-primary-fixed-variant: '#00458f'
  secondary-fixed: '#ffdbc8'
  secondary-fixed-dim: '#ffb68b'
  on-secondary-fixed: '#321200'
  on-secondary-fixed-variant: '#753400'
  tertiary-fixed: '#8ff9aa'
  tertiary-fixed-dim: '#73dc90'
  on-tertiary-fixed: '#00210c'
  on-tertiary-fixed-variant: '#005227'
  background: '#f9f9ff'
  on-background: '#191c21'
  surface-variant: '#e2e2e9'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.4'
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.5'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  caption:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max-width: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The brand personality for this design system is **Helpful, Reliable, and Professional**. It serves as a bridge (Setu) between skilled service providers and consumers in India. The visual language balances institutional trust with modern accessibility.

The chosen style is **Corporate / Modern** with a focus on high-end service marketplace aesthetics. It utilizes generous whitespace to reduce cognitive load and premium "soft-touch" elevation to denote a higher tier of service quality. The UI aims to evoke an emotional response of security and competence, ensuring that users feel confident when booking home or professional services.

## Colors

The palette is derived directly from the brand logo to ensure instant recognition and continuity.

*   **Primary (Deep Navy):** Used for primary actions, headers, and key navigation elements to establish authority.
*   **Secondary (Vibrant Orange):** Reserved for high-impact calls to action (CTAs), special offers, and highlighting active status.
*   **Success (Teal/Green):** Utilized for "Verified" badges, availability indicators, and successful completion states.
*   **Neutral Palette:** A base of soft light grays prevents the interface from feeling clinical, while dark charcoal headings maintain high readability and a professional hierarchy.

## Typography

**Plus Jakarta Sans** is the exclusive typeface for this design system. Its modern, geometric construction feels approachable yet precise.

*   **Headings:** Use bold or extra-bold weights to create a "strong hierarchy." Display sizes should use tighter letter spacing for a premium editorial look.
*   **Body Copy:** Maintain a generous line height (1.6) to ensure maximum readability for service descriptions and reviews.
*   **Labels:** Use semi-bold or bold weights for form labels and trust indicators to ensure they stand out even at smaller sizes.

## Layout & Spacing

This design system uses a **Fluid Grid** with fixed maximum width for desktop consistency.

*   **Desktop:** 12-column grid with 24px gutters. Outer margins are flexible but anchored at a minimum of 48px to allow the content to breathe.
*   **Mobile:** 4-column grid with 16px margins.
*   **Rhythm:** An 8px base unit governs all padding and margin increments. Vertical rhythm is established through "stack" tokens (8px, 16px, 32px) to ensure consistent grouping of related content like service categories or provider profiles.

## Elevation & Depth

Visual hierarchy is established using **Ambient Shadows** and **Tonal Layers**.

*   **The Foundation:** Backgrounds use a very light gray (`#F8FAFC`), allowing white cards (`#FFFFFF`) to pop with a soft elevation.
*   **Shadows:** Use extra-diffused shadows with a hint of the Primary Navy color in the shadow mix (e.g., `0 8px 24px rgba(0, 74, 153, 0.06)`). This prevents shadows from looking "dirty" and maintains the premium feel.
*   **Borders:** Use thin (1px) borders in a light neutral (`#E2E8F0`) for low-elevation elements like input fields and list dividers to keep the UI clean and structured.

## Shapes

The shape language is consistently **Rounded** to evoke friendliness and modern hospitality.

*   **Standard Components:** Buttons, inputs, and small cards use the `rounded` (8px/0.5rem) base.
*   **Large Containers:** Main service cards and modal overlays use `rounded-lg` (16px) or `rounded-xl` (24px) to create a softer, more inviting appearance.
*   **Avatars:** Provider profile photos should always be fully circular (pill-shaped) to represent the "human" element of the brand.

## Components

*   **Buttons:** Primary buttons use the Deep Navy background with white text. CTA buttons (e.g., "Book Now") use the Vibrant Orange to drive conversions. All buttons should have 12px vertical padding and 24px horizontal padding.
*   **Trust Badges:** Central to the experience. These should be Teal/Green with a small check icon, utilizing a soft background tint (e.g., 10% opacity Green) and dark green text.
*   **Cards:** Service provider cards must feature a subtle shadow on hover, the "Verified" badge in the top right, and clear 16px padding.
*   **Input Fields:** Use 1px borders with 12px internal padding. On focus, the border should transition to the Primary Navy with a subtle outer glow.
*   **Chips/Tags:** Used for service categories (e.g., "Plumbing", "Electrical"). These use light gray backgrounds with medium gray text, switching to Primary Navy when selected.
*   **Progress Indicators:** Use the Vibrant Orange for step-trackers during the booking process to keep the user engaged.