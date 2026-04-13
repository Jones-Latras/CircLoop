# CircLoop Demo Website - Comprehensive Build Plan

> **AI Agent Instructions:**
> After completing **any step** in this document, immediately update the checkbox from `[ ]` to `[x]` in this file.
> Mark steps as complete **as soon as they are done**, not at the end of a phase.
> Do not skip ahead without marking completed steps. This file is the single source of truth for build progress.

---

## Project Overview

**CircLoop** is an AI-Powered Circular Economy Platform for the Caraga region of the Philippines. This demo website serves as a **compelling hackathon showcase** - a fully interactive, visually polished single-page application that demonstrates all four platform modules with simulated AI responses and realistic UI/UX.

**Goal:** Impress hackathon judges with a polished, functional-feeling demo that communicates the platform's vision, scope, and impact clearly.

---

## Design Philosophy

- **Theme:** Deep forest green + electric teal + warm amber accent
- **Aesthetic:** Modern, editorial, clean
- **Motion:** Smooth scroll-driven animations, number counters, and module transitions
- **Typography:** `Syne` (display/headings) + `Inter` (body) via Google Fonts
- **Dark mode first** - environmental dark palette reinforces the eco brand
- **No generic cards stacked on cards** - each section has a unique structural identity
- **Accent color:** `#00E5A0` (electric mint green)

---

## Tech Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | **Next.js** | SSR, routing, performance |
| Styling | **Tailwind CSS** | Rapid layout with design system |
| Animation | **Framer Motion** | Scroll-driven and interactive animations |
| Charts | **Recharts** | Supply chain and food waste visualizations |
| Icons | **Lucide React** | Clean icon set |
| Maps | **Leaflet.js + React-Leaflet** | Caraga map with drop-off points overlay |
| AI Simulation | **Streaming text effect (custom)** | Simulates Claude API responses |
| Fonts | **Google Fonts (next/font)** | Syne + Inter |
| Hosting | **Vercel** | Free, fast, zero config |

---

## Site Structure

```text
/ (Landing Page)
|-- Hero Section
|-- Problem Statement Section
|-- Platform Architecture Diagram
|-- Module 1: Smart Waste Scanner
|-- Module 2: Resource Marketplace
|-- Module 3: Food Waste Tracker
|-- Module 4: Supply Chain Tracker
|-- Impact Statistics Section
|-- Technology Stack Section
`-- Call to Action / Footer

/scanner
/marketplace
/food-waste
/supply
```

---

## Phase 0 - Project Initialization

### 0.1 Scaffold and Tooling
- [x] Run: `npx create-next-app@latest ./ --typescript --tailwind --app --no-src-dir --import-alias "@/*"` in the circloop directory
- [x] Install dependencies:
  ```
  npm install framer-motion recharts lucide-react react-leaflet leaflet @types/leaflet
  ```
- [x] Install Google Fonts via `next/font`: `Syne` (700, 800) + `Inter` (400, 500, 600)
- [x] Configure custom Tailwind design tokens using Tailwind v4 `@theme inline` in `app/globals.css`
  - Colors: `forest` (#0D1F1A), `teal` (#00E5A0), `amber` (#F5A623), `ash` (#8A9A96)
  - Font families: `display` (Syne), `body` (Inter)
- [x] Set up `app/globals.css` with CSS variables for the design system
- [x] Configure path aliases in `tsconfig.json`

### 0.2 Design System Foundation
- [x] Create `components/ui/Button.tsx` - primary, secondary, ghost variants
- [x] Create `components/ui/SectionLabel.tsx` - small all-caps category label used above headings
- [x] Create `components/ui/AnimatedNumber.tsx` - count-up animation for statistics
- [x] Create `components/ui/ModuleTag.tsx` - colored tag chips
- [x] Create `components/ui/TypewriterText.tsx` - streaming AI response simulation effect
- [x] Set up `lib/utils.ts` - `cn()` class merge utility

---

## Phase 1 - Landing Page: Hero + Problem

### 1.1 Navbar
- [x] Create `components/layout/Navbar.tsx`
  - Floating glassmorphism bar that appears after scroll
  - Nav links: How It Works, Modules, Impact, Try Demo
  - CTA button: "Explore Platform"
  - Smooth scroll behavior

### 1.2 Hero Section
- [x] Create `components/sections/Hero.tsx`
  - Full-viewport dark background with animated mesh effect
  - Large headline: "Caraga's Waste, Reimagined."
  - Subheadline explaining the platform
  - Two CTAs: "See How It Works" and "Try the Demo"
  - 4 module icons floating in orbit around the hero badge

### 1.3 Problem Section
- [x] Create `components/sections/Problem.tsx`
  - Headline: "Caraga's Waste Crisis - By the Numbers"
  - 4 animated statistics
  - 4 problem statement cards in a 2x2 editorial grid

---

## Phase 2 - Architecture Diagram Section

### 2.1 Platform Architecture
- [x] Create `components/sections/Architecture.tsx`
  - Animated module diagram around a central AI core
  - Modules highlight on interaction and show stakeholder coverage
  - Section label: "How It All Connects"

---

## Phase 3 - Four Module Showcase Sections

### 3.1 Module 1 - Smart Waste Scanner
- [x] Create `components/sections/WasteScanner.tsx`
  - Headline + feature bullets + gamification callout
  - Interactive scanner UI
  - Simulated AI result card

### 3.2 Module 2 - Resource Marketplace
- [x] Create `components/sections/ResourceMarketplace.tsx`
  - Headline + feature bullets
  - Interactive marketplace cards
  - Simulated AI matching result
  - Match confidence score bar

### 3.3 Module 3 - Food Waste Tracker
- [x] Create `components/sections/FoodWasteTracker.tsx`
  - Headline + feature bullets
  - Interactive weekly waste chart
  - Toggle between current week and forecast
  - Suggested partners list

### 3.4 Module 4 - Supply Chain Tracker
- [x] Create `components/sections/SupplyChain.tsx`
  - Headline + feature bullets
  - Interactive dashboard
  - Material flow diagram
  - Municipality-level stats table

---

## Phase 4 - Impact + Tech Stack + CTA

### 4.1 Impact Section
- [x] Create `components/sections/Impact.tsx`
  - Headline: "What CircLoop Could Achieve"
  - Grid of 3 projected impact metrics

### 4.2 Tech Stack Section
- [x] Create `components/sections/TechStack.tsx`
  - Headline: "Built on Proven Technology"
  - 3-column explanation cards

### 4.3 Footer + CTA
- [x] Create `components/sections/Footer.tsx`
  - Full-width CTA band
  - Email signup field
  - Logo + tagline + footer links

---

## Phase 5 - Full-Page Module Demo Pages

### 5.1 /scanner - Waste Scanner Demo
- [x] Create `app/scanner/page.tsx`

### 5.2 /marketplace - Resource Marketplace Demo
- [x] Create `app/marketplace/page.tsx`

### 5.3 /food-waste - Food Waste Tracker Demo
- [x] Create `app/food-waste/page.tsx`

### 5.4 /supply - Supply Chain Dashboard Demo
- [x] Create `app/supply/page.tsx`

---

## Phase 6 - Polish and Performance

### 6.1 Animations and Micro-interactions
- [x] Scroll-triggered section entry animations (fade + slide up) on all sections
- [x] Smooth anchor scroll navigation
- [x] Hover effects on interactive elements
- [ ] Module section transitions: background color shift as user scrolls through each module

### 6.2 Responsive Design
- [x] All sections fully responsive (mobile, tablet, desktop)
- [x] Navbar collapses to hamburger menu on mobile
- [x] Module showcase sections stack vertically on mobile
- [x] Demo pages adapt to single-column on mobile

### 6.3 SEO + Metadata
- [x] Set `<title>`, `<meta description>` for the landing page
- [x] Add Open Graph tags for social sharing
- [x] Add `robots.txt` and `sitemap.xml`
- [x] Semantic HTML structure (landmark regions, heading hierarchy)

### 6.4 Performance
- [x] Lazy load Leaflet map with `next/dynamic`
- [ ] Optimize all images with `next/image`
- [ ] Minimize bundle size - code split demo pages

---

## Phase 7 - Deployment

- [x] Push code to GitHub repository
- [ ] Connect repo to Vercel
- [ ] Set environment variables (none required for demo)
- [ ] Deploy and verify production build
- [ ] Test all interactive demos on production URL
- [ ] Share live URL in hackathon submission

---

## Progress Summary

| Phase | Description | Status |
|-------|-------------|--------|
| 0 | Project Initialization | Done |
| 1 | Hero + Problem Sections | Done |
| 2 | Architecture Diagram | Done |
| 3 | Four Module Showcase Sections | Done |
| 4 | Impact + Tech Stack + Footer | Done |
| 5 | Full-Page Demo Pages | Done |
| 6 | Polish and Performance | In Progress |
| 7 | Deployment | In Progress |
