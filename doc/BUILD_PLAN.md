# CircLoop Demo Website — Comprehensive Build Plan

> **AI Agent Instructions:**
> After completing **any step** in this document, immediately update the checkbox from `[ ]` to `[x]` in this file.
> Mark steps as complete **as soon as they are done**, not at the end of a phase.
> Do not skip ahead without marking completed steps. This file is the single source of truth for build progress.

---

## Project Overview

**CircLoop** is an AI-Powered Circular Economy Platform for the Caraga region of the Philippines. This demo website serves as a **compelling hackathon showcase** — a fully interactive, visually stunning single-page application that demonstrates all four platform modules with simulated AI responses and realistic UI/UX.

**Goal:** Impress hackathon judges with a polished, functional-feeling demo that communicates the platform's vision, scope, and impact clearly.

---

## Design Philosophy

- **Theme:** Deep forest green + electric teal + warm amber accent — evoking sustainability, technology, and Philippine vibrancy
- **Aesthetic:** Modern, editorial, clean — sections breathe with whitespace; no clutter
- **Motion:** Smooth scroll-driven animations, number counters, and module transitions
- **Typography:** `Syne` (display/headings) + `Inter` (body) via Google Fonts
- **Dark mode first** — environmental dark palette reinforces the eco brand
- **No generic cards stacked on cards** — each section has a unique structural identity
- **Accent color:** `#00E5A0` (electric mint green) — the CircLoop signature color

---

## Tech Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | **Next.js 15 (App Router)** | SSR, routing, performance |
| Styling | **Tailwind CSS** | Rapid layout with design system |
| Animation | **Framer Motion** | Scroll-driven and interactive animations |
| Charts | **Recharts** | Supply chain and food waste visualizations |
| Icons | **Lucide React** | Clean icon set |
| Maps | **Leaflet.js + React-Leaflet** | Caraga map with drop-off points overlay |
| AI Simulation | **Streaming text effect (custom)** | Simulates Claude API responses |
| Image Recognition | **Static mock UI** | Simulates Google Vision waste scan |
| Fonts | **Google Fonts (next/font)** | Syne + Inter |
| Hosting | **Vercel** | Free, fast, zero config |

---

## Site Structure

```
/ (Landing Page)
├── Hero Section
├── Problem Statement Section
├── Platform Architecture Diagram
├── Module 1: Smart Waste Scanner (interactive)
├── Module 2: Resource Marketplace (interactive)
├── Module 3: Food Waste Tracker (interactive)
├── Module 4: Supply Chain Tracker (interactive)
├── Impact Statistics Section
├── Technology Stack Section
└── Call to Action / Footer

/scanner     → Full-page interactive demo (Module 1)
/marketplace → Full-page interactive demo (Module 2)
/food-waste  → Full-page interactive demo (Module 3)
/supply      → Full-page interactive demo (Module 4)
```

---

## Phase 0 — Project Initialization

### 0.1 Scaffold and Tooling
- [ ] Run: `npx create-next-app@latest ./ --typescript --tailwind --app --no-src-dir --import-alias "@/*"` in the circloop directory
- [ ] Install dependencies:
  ```
  npm install framer-motion recharts lucide-react react-leaflet leaflet @types/leaflet
  ```
- [ ] Install Google Fonts via `next/font`: `Syne` (700, 800) + `Inter` (400, 500, 600)
- [ ] Configure `tailwind.config.ts` with custom design tokens:
  - Colors: `forest` (#0D1F1A), `teal` (#00E5A0), `amber` (#F5A623), `ash` (#8A9A96)
  - Font families: `display` (Syne), `body` (Inter)
- [ ] Set up `app/globals.css` with CSS variables for the design system
- [ ] Configure path aliases in `tsconfig.json`

### 0.2 Design System Foundation
- [ ] Create `components/ui/Button.tsx` — primary, secondary, ghost variants
- [ ] Create `components/ui/SectionLabel.tsx` — small all-caps category label used above headings
- [ ] Create `components/ui/AnimatedNumber.tsx` — count-up animation for statistics
- [ ] Create `components/ui/ModuleTag.tsx` — colored tag chips (one per module theme)
- [ ] Create `components/ui/TypewriterText.tsx` — streaming AI response simulation effect
- [ ] Set up `lib/utils.ts` — `cn()` class merge utility

---

## Phase 1 — Landing Page: Hero + Problem

### 1.1 Navbar
- [ ] Create `components/layout/Navbar.tsx`
  - Floating glassmorphism bar that appears after scroll
  - Logo: CircLoop wordmark with ♻ glyph integrated
  - Nav links: How It Works · Modules · Impact · Try Demo
  - CTA button: "Explore Platform"
  - Smooth scroll behavior

### 1.2 Hero Section
- [ ] Create `components/sections/Hero.tsx`
  - Full-viewport dark background with animated particle/mesh effect (CSS only, performant)
  - Large headline: "Caraga's Waste, Reimagined." with word-by-word reveal animation
  - Subheadline explaining the platform in one sentence
  - Two CTAs: "See How It Works" (scroll) and "Try the Demo" (link to /scanner)
  - Animated circular badge/logo rotating slowly in background
  - 4 module icons floating in orbit around the hero badge (Framer Motion)

### 1.3 Problem Section
- [ ] Create `components/sections/Problem.tsx`
  - Headline: "Caraga's Waste Crisis — By the Numbers"
  - 4 animated statistics (count-up on scroll):
    - X% of recyclables end up in landfills
    - X tons of food waste per month
    - X municipalities with no centralized disposal tracking
    - X% of SMEs unconnected to recyclers
  - Below stats: 4 problem statement cards in a 2×2 editorial grid
  - Each problem links visually to its solution module

---

## Phase 2 — Architecture Diagram Section

### 2.1 Platform Architecture
- [ ] Create `components/sections/Architecture.tsx`
  - Animated SVG diagram showing 4 modules feeding into central AI Core Hub
  - Stakeholder nodes around the hub: Citizens · Businesses · LGUs · Recyclers
  - Modules pulse/highlight on hover, showing which stakeholders they serve
  - Built with pure SVG + Framer Motion (no external diagram library)
  - Section label: "How It All Connects"

---

## Phase 3 — Four Module Showcase Sections

Each module section on the landing page is a **full-width immersive section** with:
- Left: description, features list, module tag
- Right: interactive mini-demo UI embedded in the page

### 3.1 Module 1 — Smart Waste Scanner
- [ ] Create `components/sections/WasteScanner.tsx`
  - Left: Headline + 3 feature bullets + gamification callout
  - Right: **Interactive mock scanner UI**
    - Upload zone / image selector (choose from preset waste images)
    - Animated "scanning" progress bar on selection
    - Simulated AI result card: material type, instructions, nearest drop-off
    - Map pin overlay on a small Leaflet map showing Butuan City
  - Accent color: Electric Teal `#00E5A0`

### 3.2 Module 2 — Resource Marketplace
- [ ] Create `components/sections/ResourceMarketplace.tsx`
  - Left: Headline + feature bullets (AI matching, smart pricing)
  - Right: **Interactive mock marketplace**
    - 3 listing cards (scrap metal, plastic bottles, cardboard)
    - "Find Match" button triggers animated AI matching sequence
    - Simulated Claude API streaming text response with a matched buyer profile
    - Match confidence score bar
  - Accent color: Electric Blue `#3B82F6`

### 3.3 Module 3 — Food Waste Tracker
- [ ] Create `components/sections/FoodWasteTracker.tsx`
  - Left: Headline + feature bullets (logging, AI prediction, nearby farms)
  - Right: **Interactive mock tracker**
    - Weekly food waste bar chart (Recharts) with a "prediction" bar in amber
    - Toggle between "This Week" and "AI Forecast" views
    - Below chart: suggested partners list (composting site, biogas facility, farm)
  - Accent color: Warm Amber `#F5A623`

### 3.4 Module 4 — Supply Chain Tracker
- [ ] Create `components/sections/SupplyChain.tsx`
  - Left: Headline + feature bullets (material flow, LGU dashboard, anomaly detection)
  - Right: **Interactive mock dashboard**
    - Sankey-style flow diagram or simple animated flow showing materials moving between nodes
    - "Flag Inefficiency" button triggers an AI alert callout
    - Municipality-level stats table for Caraga provinces
  - Accent color: Purple `#8B5CF6`

---

## Phase 4 — Impact + Tech Stack + CTA

### 4.1 Impact Section
- [ ] Create `components/sections/Impact.tsx`
  - Headline: "What CircLoop Could Achieve"
  - Grid of 3 projected impact metrics (animated on scroll)
  - Short paragraph on alignment with Caraga's regional development plan
  - Subtle world map or Philippines map outline as background decoration

### 4.2 Tech Stack Section
- [ ] Create `components/sections/TechStack.tsx`
  - Headline: "Built on Proven Technology"
  - Horizontal scrollable logo strip for tech logos (React, Supabase, Claude, etc.)
  - Below strip: 3-column explanation cards (Frontend · AI Layer · Infrastructure)
  - No heavy borders — just icon + label + one-line description per tech

### 4.3 Footer + CTA
- [ ] Create `components/sections/Footer.tsx`
  - Full-width dark CTA band: "Join the Circular Economy"
  - Email signup field (no backend — just a toast confirmation)
  - CircLoop logo + tagline
  - Links: GitHub · Proposal Deck · Contact
  - Bottom bar: "Built for Hackathon 2026 · Caraga Region, Philippines"

---

## Phase 5 — Full-Page Module Demo Pages

Each demo page provides a deeper, more detailed interactive experience for judges who click "Try Demo."

### 5.1 /scanner — Waste Scanner Demo
- [ ] Create `app/scanner/page.tsx`
  - Upload any image (or choose from 6 preset waste images)
  - Animated scanning effect with bounding box overlays
  - Detailed AI result: material, recyclability %, CO₂ impact, instructions
  - Interactive Leaflet map of Caraga with 8 simulated drop-off markers
  - Points/gamification counter: "You've earned 50 CircPoints!"

### 5.2 /marketplace — Resource Marketplace Demo
- [ ] Create `app/marketplace/page.tsx`
  - Full marketplace UI: left sidebar filters + right listing grid
  - 8 realistic listings with photos (generated), prices, locations
  - "Post a Listing" form (simulated submit)
  - AI matching panel: select a listing → stream a Claude-style match recommendation
  - Price history sparkline for each material type

### 5.3 /food-waste — Food Waste Tracker Demo
- [ ] Create `app/food-waste/page.tsx`
  - Daily food waste logging form by category
  - Running weekly summary chart
  - AI forecast panel: "Based on your logs, next week's waste is predicted to be X kg"
  - Partner directory: map view of nearby composting sites, farms, biogas operators

### 5.4 /supply — Supply Chain Dashboard Demo
- [ ] Create `app/supply/page.tsx`
  - Full LGU dashboard layout
  - Province-level stats cards (Agusan del Norte, Agusan del Sur, Surigao, Dinagat)
  - Interactive material flow diagram
  - "Generate AI Report" button → streams a policy recommendation

---

## Phase 6 — Polish and Performance

### 6.1 Animations and Micro-interactions
- [ ] Scroll-triggered section entry animations (fade + slide up) on all sections
- [ ] Smooth anchor scroll navigation
- [ ] Hover effects on all interactive elements
- [ ] Module section transitions: bg color shift as user scrolls through each module

### 6.2 Responsive Design
- [ ] All sections fully responsive (mobile, tablet, desktop)
- [ ] Navbar collapses to hamburger menu on mobile
- [ ] Module showcase sections stack vertically on mobile
- [ ] Demo pages adapt to single-column on mobile

### 6.3 SEO + Metadata
- [ ] Set `<title>`, `<meta description>` for each page
- [ ] Add Open Graph tags for social sharing
- [ ] Add `robots.txt` and `sitemap.xml`
- [ ] Semantic HTML structure (landmark regions, heading hierarchy)

### 6.4 Performance
- [ ] Lazy load Leaflet map (dynamic import with `next/dynamic`)
- [ ] Optimize all images with `next/image`
- [ ] Minimize bundle size — code split demo pages

---

## Phase 7 — Deployment

- [ ] Push code to GitHub repository
- [ ] Connect repo to Vercel
- [ ] Set environment variables (none required for demo — all data is simulated)
- [ ] Deploy and verify production build
- [ ] Test all interactive demos on production URL
- [ ] Share live URL in hackathon submission

---

## File Structure

```
circloop/
├── app/
│   ├── layout.tsx              # Root layout with fonts and metadata
│   ├── page.tsx                # Landing page (assembles all sections)
│   ├── globals.css             # Design system CSS variables
│   ├── scanner/
│   │   └── page.tsx
│   ├── marketplace/
│   │   └── page.tsx
│   ├── food-waste/
│   │   └── page.tsx
│   └── supply/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   └── Navbar.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Problem.tsx
│   │   ├── Architecture.tsx
│   │   ├── WasteScanner.tsx
│   │   ├── ResourceMarketplace.tsx
│   │   ├── FoodWasteTracker.tsx
│   │   ├── SupplyChain.tsx
│   │   ├── Impact.tsx
│   │   ├── TechStack.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── SectionLabel.tsx
│       ├── AnimatedNumber.tsx
│       ├── ModuleTag.tsx
│       └── TypewriterText.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── images/               # Waste sample images, logos
├── doc/
│   ├── BUILD_PLAN.md         # This file
│   └── CircLoop_Hackathon_Proposal.docx
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## Design Tokens

```ts
// tailwind.config.ts — Custom Colors
colors: {
  forest:  { DEFAULT: '#0D1F1A', 50: '#1A3530', 100: '#0D1F1A' },
  teal:    { DEFAULT: '#00E5A0', dark: '#00B87A' },
  amber:   { DEFAULT: '#F5A623', light: '#FFD08A' },
  purple:  { DEFAULT: '#8B5CF6' },
  blue:    { DEFAULT: '#3B82F6' },
  ash:     { DEFAULT: '#8A9A96', light: '#C4D0CB' },
  surface: { DEFAULT: '#111F1B', raised: '#162820', border: '#243B33' },
}

// Font families
fontFamily: {
  display: ['Syne', 'sans-serif'],
  body:    ['Inter', 'sans-serif'],
}
```

---

## Progress Summary

| Phase | Description | Status |
|-------|-------------|--------|
| 0 | Project Initialization | ⬜ Not Started |
| 1 | Hero + Problem Sections | ⬜ Not Started |
| 2 | Architecture Diagram | ⬜ Not Started |
| 3 | Four Module Showcase Sections | ⬜ Not Started |
| 4 | Impact + Tech Stack + Footer | ⬜ Not Started |
| 5 | Full-Page Demo Pages | ⬜ Not Started |
| 6 | Polish and Performance | ⬜ Not Started |
| 7 | Deployment | ⬜ Not Started |

> Update the status column as phases complete: ⬜ Not Started → 🔄 In Progress → ✅ Done
