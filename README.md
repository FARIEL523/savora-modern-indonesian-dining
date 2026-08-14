# SAVORA — Modern Indonesian Dining

> **Indonesia, Reimagined.**

SAVORA is a cinematic luxury restaurant web experience built around modern Indonesian fine dining. The project combines editorial typography, cinematic photography, refined layouts, and subtle motion to translate Indonesian culinary heritage into a contemporary digital experience.

## ✦ Live Experience

**[View Live Website](https://savora-modern-indonesian-dining.vercel.app/)**

**Repository:** `savora-modern-indonesian-dining`

---

## Overview

SAVORA is designed as a premium digital experience rather than a conventional restaurant template.

The visual direction focuses on:

- Quiet luxury
- Modern Indonesian identity
- Editorial composition
- Cinematic photography
- Refined typography
- Generous whitespace
- Subtle, intentional motion
- Responsive interaction

The core concept is:

> **Rooted in heritage. Created for today.**

---

## ✦ Features

- Cinematic full-screen hero
- Responsive navigation
- Mobile fullscreen menu
- Smooth scrolling
- GSAP-powered scroll animations
- ScrollTrigger interactions
- Subtle desktop custom cursor
- Interactive menu image previews
- Editorial menu presentation
- Signature dish showcase
- Immersive dining experience section
- Restaurant story
- Kitchen / chef story
- Indonesian archipelago storytelling
- Reservation interface with validation and success state
- Responsive layouts for mobile, tablet, and desktop
- Reduced-motion support
- SEO metadata and Open Graph configuration
- Custom 404 experience

---

## ✦ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js** | React framework and application architecture |
| **React** | UI component system |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Styling and responsive layout |
| **GSAP** | Motion and animation |
| **ScrollTrigger** | Scroll-based animation |
| **Lenis** | Smooth scrolling |
| **Lucide React** | Interface icons |
| **next/font** | Font loading and optimization |

---

## ✦ Design System

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| Warm Ivory | `#F3EEE5` | Primary light background |
| Deep Brown | `#211914` | Primary dark background |
| Dark Olive | `#293126` | Feature sections |
| Muted Gold | `#B59A68` | Accent |
| Soft Beige | `#D8CCBA` | Secondary neutral |

### Typography

**Display:** Cormorant Garamond

**Body / UI:** Manrope

The typography system combines an expressive serif display face with a clean sans-serif interface to create an editorial fine-dining aesthetic.

---

## ✦ Project Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── not-found.tsx
│
├── components/
│   ├── motion/
│   ├── navigation/
│   ├── hero/
│   ├── philosophy/
│   ├── signature-dish/
│   ├── menu/
│   ├── experience/
│   ├── story/
│   ├── heritage/
│   ├── reservation/
│   └── footer/
│
├── data/
├── hooks/
├── lib/
└── types/

public/
└── assets/
```

The project also includes product and design documentation:

```text
PRD_SAVORA.md
DESIGN_SAVORA.md
SKILL_SAVORA.md
CONTENT_SAVORA.md
```

---

## ✦ Getting Started

### Requirements

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/FARIEL523/savora-modern-indonesian-dining.git
cd savora-modern-indonesian-dining
npm install
```

### Development

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

---

## ✦ Content

The website content is controlled through `CONTENT_SAVORA.md`.

The content system covers:

- Brand messaging
- Hero copy
- Restaurant philosophy
- Signature dish
- Menu
- Dining experiences
- Restaurant story
- Kitchen story
- Indonesian heritage
- Reservations
- Footer
- SEO metadata
- Microcopy

The project intentionally avoids invented:

- Awards
- Michelin stars
- Chef credentials
- Testimonials
- Restaurant history
- Customer reviews
- Reservation availability

---

## ✦ Motion Philosophy

SAVORA uses motion as part of the storytelling rather than decoration.

The animation language is intentionally:

**Slow · Subtle · Cinematic · Intentional**

Examples include:

- Hero image reveals
- Typography reveals
- Image clip-path transitions
- Subtle parallax
- Scroll-driven storytelling
- Menu image previews
- Button interactions
- Desktop custom cursor

The experience also respects `prefers-reduced-motion`.

---

## ✦ Reservation

The current reservation interface is a **frontend MVP interaction**.

It includes:

- Date selection
- Guest selection
- Time selection
- Basic validation
- Success state

There is currently no real reservation backend or real-time availability system.

The interface is structured so a real reservation API can be integrated later.

---

## ✦ Responsive Experience

SAVORA is designed for:

- Mobile
- Tablet
- Desktop
- Large desktop displays

Desktop-specific interactions gracefully adapt to touch devices.

Example:

```text
Desktop
Hover → Menu image preview

Mobile
Tap → Menu image preview
```

The custom cursor is limited to pointer-based desktop environments.

---

## ✦ Design Principles

SAVORA deliberately avoids common visual trends that conflict with the brand direction.

No:

- Glassmorphism
- Neon colors
- Excessive gradients
- Excessive gold
- Generic SaaS cards
- Excessive rounded containers
- Excessive shadows
- Random decorative graphics
- Overly aggressive animations

The goal is **quiet luxury**, not visual noise.

---

## ✦ Project Documentation

| Document | Purpose |
|---|---|
| `PRD_SAVORA.md` | Product requirements and scope |
| `DESIGN_SAVORA.md` | Visual and interaction direction |
| `SKILL_SAVORA.md` | AI engineering and implementation rules |
| `CONTENT_SAVORA.md` | Approved website content |

---

## ✦ Deployment

The project is designed for deployment on **Vercel**.

```text
GitHub
   ↓
Vercel
   ↓
Production
```

No special backend infrastructure is required for the current MVP.

---

## ✦ Project Status

**Status:** Completed — MVP

Current focus:

- Production deployment
- Portfolio presentation
- Future refinement

---

## ✦ Credits

Designed and developed by **Muhammad Fariel Gifari**.

Built as a creative frontend project exploring the intersection of:

**Indonesian culinary heritage × luxury branding × modern web interaction.**

---

## License

This project is intended for portfolio and educational purposes.

All SAVORA branding, copy, visual direction, and original project assets are part of this project and should not be reused as a commercial restaurant identity without permission.
