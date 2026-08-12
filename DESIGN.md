# DESIGN.md - KaamSetu Service Marketplace UI/UX Design System Specification

> **Source of Truth:** Google Stitch Project  
> **Project Title:** KaamSetu Service Marketplace UI/UX  
> **Project ID:** `3846236378224808603`  
> **Design Theme Name:** Setu Modern Heritage  
> **Primary Font:** Plus Jakarta Sans  

---

## 1. KaamSetu Brand & Visual System Overview

### Brand Identity & Mission
**KaamSetu** serves as a digital bridge (*Setu*) connecting blue-collar skilled workers (Electricians, Plumbers, Carpenters, Technicians) with consumers and businesses across India.

- **Brand Tone:** Helpful, Reliable, Professional, Institutional Trust.
- **Tagline:** *Har Kaam Ka Sahi Insaan*
- **Visual Style:** Modern Corporate Service Marketplace with high-end elevation, ambient soft-touch shadows, clean whitespace, and prominent verification indicators.

---

## 2. Complete Color Palette Tokens

### Primary Brand Colors
- **Primary Navy (Deep):** `#00346F` / `#0B4F9C` (Headers, Primary Buttons, Authority Elements)
- **Primary Container Blue:** `#004A99` (Active states, elevated containers)
- **On Primary (Text):** `#FFFFFF`
- **Primary Fixed Dim:** `#ABC7FF`

### Secondary Accent Colors
- **Secondary Saffron Orange:** `#994700` / `#FF6B00` (High-impact CTAs, Book Now buttons, Highlights)
- **Secondary Container (Vibrant Orange):** `#FB7800` (Urgency tags, active step trackers)
- **On Secondary:** `#FFFFFF`
- **Secondary Light Tint:** `#FFF7ED`

### Trust & Status Colors
- **Success / Trust Green (Teal):** `#003E1C` / `#00582A` / `#10B981` (Govt Aadhaar & Police Verified badges)
- **Success Container:** `#69D187` / `#ECFDF5`
- **Warning Yellow / Gold:** `#F59E0B` (Ratings, pending KYC audit states)
- **Error Red:** `#BA1A1A` / `#EF4444`
- **Error Container:** `#FFDAD6`

### Neutral Surface Palette
- **Background / Main Surface:** `#F9F9FF` / `#F8FAFC`
- **Surface Container Lowest:** `#FFFFFF` (Card surfaces, modals)
- **Surface Container Low:** `#F3F3FA`
- **Surface Container High:** `#E7E8EF`
- **Surface Variant:** `#E2E2E9` / `#E2E8F0` (Borders, subtle dividers)
- **On Surface / Text Primary:** `#191C21` / `#0F172A`
- **On Surface Variant / Text Muted:** `#424751` / `#64748B`
- **Outline:** `#737783` / `#CBD5E1`

---

## 3. Typography System (Plus Jakarta Sans)

| Token Name | Font Size | Font Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|
| `display-lg` | 48px | 800 (ExtraBold) | 1.2 | -0.02em | Hero Main Headline |
| `headline-lg` | 32px | 700 (Bold) | 1.3 | 0 | Section Titles |
| `headline-lg-mobile` | 28px | 700 (Bold) | 1.3 | 0 | Mobile Section Titles |
| `headline-md` | 24px | 700 (Bold) | 1.4 | 0 | Card Group Titles |
| `title-lg` | 20px | 600 (SemiBold) | 1.5 | 0 | Worker Names, Sub-headers |
| `body-lg` | 18px | 400 (Regular) | 1.6 | 0 | Sub-titles, Hero Lead Paragraphs |
| `body-md` | 16px | 400 (Regular) | 1.6 | 0 | Standard Body Text, Descriptions |
| `label-md` | 14px | 600 (SemiBold) | 1.4 | +0.01em | Buttons, Form Labels, Filter Tags |
| `caption` | 12px | 500 (Medium) | 1.4 | 0 | Badges, Micro-copy, Timestamps |

---

## 4. Grid, Layout & Spacing Rules

- **Base Rhythm:** 8px base unit (`spacing.base: 8px`).
- **Container Max Width:** 1200px / 1280px centered.
- **Desktop Grid:** 12-column grid with 24px gutters and 48px outer margins.
- **Mobile Grid:** 4-column grid with 16px outer margins.
- **Elevation System:**
  - Background surface: `#F9F9FF`
  - Cards: White (`#FFFFFF`) with 1px border (`#E2E8F0`) and ambient shadow `0 8px 24px rgba(0, 52, 111, 0.06)`.
  - Radius Tokens: `sm: 4px`, `md: 8px` (0.5rem), `lg: 16px` (1rem), `xl: 24px` (1.5rem), `full: 9999px`.

---

## 5. Component Specifications

### Buttons
- **Primary Button:** Background `#00346F` gradient, text `#FFFFFF`, 12px 24px padding, `rounded: 8px/12px`, font-weight 700.
- **CTA / Accent Button:** Background `#FB7800` / `#FF6B00`, text `#FFFFFF`, shadow `0 4px 12px rgba(255, 107, 0, 0.25)`.
- **Secondary Button:** Background `#F1F5F9`, border `#CBD5E1`, text `#0F172A`.
- **Outline Button:** Transparent background, 1.5px border `#00346F`, text `#00346F`.

### Trust Badges & Indicators
- **Verified Pro Badge:** Background `#ECFDF5`, border `1px solid #A7F3D0`, text `#047857`, check icon.
- **Rating Pill:** Background `#FFFBEB`, border `1px solid #FDE68A`, gold star icon `#D97706`, text `#B45309` 4.9 ★.

### Worker Cards
- Avatar: Circular 80px x 80px portrait with green verified check icon overlay.
- Title, rating score, reviews count, total completed jobs, experience years, arrival ETA badge, rate card price, and action buttons.

---

## 6. Screen-by-Screen UI Specifications & Stitch Screen References

Below is the complete inventory of all 14 screens defined in the Stitch source of truth project:

| # | Screen Title | Stitch Screen ID | Description & Key UI Elements |
|---|---|---|---|
| 1 | `kaam setu logo` | `17195627014929869281` | Brand logo asset: Blue bridge, Green worker (wrench), Orange worker (hardhat), tagline *Har Kaam Ka Sahi Insaan*. |
| 2 | `Design System` | `assets_3ed516ccfccb41dc80e6846a773aac4c` | Design system tokens, color mode LIGHT, `Plus Jakarta Sans` font, roundness specs, elevation & button rules. |
| 3 | `KaamSetu - Har Kaam Ka Sahi Insaan` | `68516b9c517c4d6482942ddeb75e9e49` | Landing Page: Hero search bar, 8 service category cards, live pro counters, trust comparison table, and top pro spotlights. |
| 4 | `KaamSetu Worker Dashboard` | `827efb391b1d4318b24fb8ca19d98889` | Worker Portal: Online/Offline toggle switch, today's earnings ₹1,850, incoming job alert cards with countdown timer, and active job navigator. |
| 5 | `KaamSetu Worker Earnings Detail` | `3e016218e02b4a36885b20b151391353` | Financial Ledger: Gross earnings, 5% platform commission breakdown, customer tips, HDFC Bank direct payout status. |
| 6 | `KaamSetu - Find Services` | `1ddb538668744f0d9d7008053a694dd6` | Service Catalog: Category tabs, transparent standard rate cards, and instant job cost estimator tool. |
| 7 | `KaamSetu - Book Ramesh Kumar` | `2865dbeab1854e4094dfb3e9f1b32975` | Booking Flow: Multi-step form, issue selector, address confirmation, optional photo upload, upfront fare breakdown. |
| 8 | `KaamSetu - Booking Confirmed` | `1a14cc9b47d54bb4a7d57907f215fc68` | Success Confirmation: Booking ID `#KS-892401`, Safety OTP `#4892`, live arrival ETA tracker (14 mins), call worker CTA. |
| 9 | `KaamSetu - Compare Electricians` | `94c18a983d3149a4983d732491b983c0` | Pro Comparison Matrix: Side-by-side comparison of Ramesh Kumar, Suresh Sharma, and Amit Verma across rates, ETA, ratings, ITI certs, and warranties. |
| 10 | `KaamSetu - Admin Command Center` | `a0139fdc1fe94436bb454b6f74eed62c` | Admin Dashboard: GMV ₹18.4L, 12,450 active pros, 3,280 daily bookings, live dispatch radar, pending verification audit queue. |
| 11 | `KaamSetu - Worker Verification Detail` | `73181c4d7a834cb4b14ad6c800846e44` | Admin KYC Audit: Inspection of Aadhaar scans, ITI skill certs, police clearance reports, and approval decision controls. |
| 12 | `KaamSetu - Ramesh Kumar Profile` | `67dfa662c8364f3991643da4a8ba028e` | Worker Profile: Master Electrician Ramesh Kumar (4.9 ★, 450+ jobs, Aadhaar verified, rate card list, past work portfolio gallery, reviews). |
| 13 | `KaamSetu - User Dashboard` | `ff827521df244df09dfc18e32a8a0272` | Customer Dashboard: Active dispatch status tracker, safety OTP code display, service history table, and PDF invoice downloads. |
| 14 | `KaamSetu - Electricians Near You` | `e65072e34bb24b85ae83ee09e3206bbb` | Nearby Search: Split screen with interactive mock map pins on the right, list of nearby verified electricians with ETA on the left. |

---

## 7. Compliance Checklist

- [x] Inspected all 14 Stitch screens via `StitchMCP` API.
- [x] Extracted theme tokens, colors, typography scales, spacing, and shape rules.
- [x] Documented visual rules, component specs, and responsive grid layouts.
- [x] Saved specification to `DESIGN.md` in project root.
