# PRD --- SAVORA

## Modern Indonesian Dining --- Luxury Restaurant Website

**Document Version:** 1.0\
**Status:** Ready for Development\
**Project Type:** Premium Restaurant Brand / Portfolio Web Project\
**Brand:** SAVORA\
**Tagline:** Modern Indonesian Dining\
**Primary Experience:** Luxury, editorial, cinematic, immersive

------------------------------------------------------------------------

## 1. Product Overview

SAVORA is a premium restaurant website concept for a fictional modern
Indonesian fine-dining brand.

The website must communicate three core ideas:

1.  **Indonesian culinary heritage**
2.  **Contemporary fine-dining craftsmanship**
3.  **Luxury hospitality experience**

The website should feel closer to a luxury hospitality/editorial
experience than a conventional restaurant template.

The visual direction combines:

-   Warm ivory
-   Deep brown
-   Muted gold
-   Dark olive
-   High-end food photography
-   Editorial typography
-   Generous whitespace
-   Cinematic motion
-   Subtle, intentional interactions

The website's primary business objective is to drive users toward
**table reservations**, while the secondary objective is to establish
SAVORA as a memorable premium restaurant brand.

------------------------------------------------------------------------

# 2. Product Goals

## Primary Goals

-   Create a visually premium restaurant website.
-   Establish SAVORA's brand identity immediately.
-   Present Indonesian cuisine as sophisticated and contemporary.
-   Make the food photography a central visual element.
-   Provide a clear reservation journey.
-   Demonstrate high-quality frontend engineering and animation.
-   Create a portfolio-level experience that feels like a real luxury
    restaurant website.

## Secondary Goals

-   Tell the restaurant's story.
-   Showcase signature dishes.
-   Introduce the dining experience.
-   Present the menu elegantly.
-   Create a memorable browsing experience through motion and
    interaction.

## Non-Goals

The initial version does not need:

-   Full restaurant POS integration.
-   Online food delivery.
-   Customer account systems.
-   Complex e-commerce.
-   Real payment processing.
-   Full restaurant management software.
-   Excessive 3D effects that do not improve the experience.

------------------------------------------------------------------------

# 3. Target Audience

## Primary Audience

### Luxury Dining Customers

Age: 25--45

Characteristics:

-   Interested in fine dining.
-   Values atmosphere and presentation.
-   Willing to pay premium prices.
-   Uses mobile and desktop devices.
-   Discovers restaurants through Instagram, Google, recommendations,
    and lifestyle media.

## Secondary Audience

### International Visitors

Visitors interested in Indonesian cuisine and premium dining
experiences.

Needs:

-   Clear English content.
-   Easy reservation flow.
-   Restaurant location information.
-   Strong visual presentation.
-   Understanding of the culinary concept.

## Tertiary Audience

### Brand / Design / Web Audience

People viewing the website as a portfolio-quality digital experience.

Needs:

-   Strong visual identity.
-   Sophisticated interaction design.
-   Smooth animations.
-   High-quality responsive implementation.

------------------------------------------------------------------------

# 4. Brand Identity

## Brand Name

**SAVORA**

## Brand Positioning

SAVORA is positioned as a modern Indonesian fine-dining restaurant that
reinterprets Indonesia's culinary heritage through contemporary
technique, premium ingredients, and refined hospitality.

## Brand Personality

-   Elegant
-   Sophisticated
-   Warm
-   Authentic
-   Contemporary
-   Confident
-   Artistic
-   Intimate

## Brand Voice

The copy should be:

-   Short
-   Refined
-   Sensory
-   Confident
-   Editorial
-   Never overly promotional

Avoid generic restaurant language such as:

> "Come and enjoy our delicious food!"

Prefer language such as:

> "Indonesia, reimagined."

------------------------------------------------------------------------

# 5. Visual Design System

## 5.1 Color Palette

### Warm Ivory

`#F3EEE5`

Primary light background.

### Deep Brown

`#211914`

Primary dark background and typography.

### Dark Olive

`#293126`

Secondary dark section background.

### Muted Gold

`#B59A68`

Accent color for buttons, details, lines, and small highlights.

### Soft Beige

`#D8CCBA`

Secondary neutral color.

------------------------------------------------------------------------

# 5.2 Typography

## Display / Heading Font

Recommended:

-   Cormorant Garamond
-   Playfair Display

Usage:

-   Hero heading
-   Section titles
-   Dish names
-   Brand storytelling
-   Large editorial typography

## Body / UI Font

Recommended:

-   Manrope
-   Inter

Usage:

-   Navigation
-   Body copy
-   Buttons
-   Labels
-   Form fields
-   Supporting information

## Typography Rules

Headings should use:

-   Large scale
-   High contrast
-   Elegant line height
-   Controlled letter spacing

Body copy should remain:

-   Clean
-   Minimal
-   Highly readable

------------------------------------------------------------------------

# 6. Information Architecture

The homepage consists of the following major sections:

1.  Preloader
2.  Navigation
3.  Cinematic Hero
4.  Restaurant Philosophy
5.  Signature Dish
6.  Menu
7.  Dining Experience
8.  Restaurant Story
9.  Reservation
10. Footer

Optional future pages:

-   `/menu`
-   `/story`
-   `/experience`
-   `/reservation`
-   `/contact`

The MVP can remain a single-page experience with anchor navigation.

------------------------------------------------------------------------

# 7. Homepage Specification

## 7.1 Preloader

### Purpose

Create a premium first impression before the main experience loads.

### Content

Display:

**SAVORA**

Optional supporting text:

**MODERN INDONESIAN DINING**

### Animation

Sequence:

1.  Brand letters appear.
2.  Letters align into the SAVORA wordmark.
3.  Preloader fades/slides away.
4.  Hero image is revealed.

### Requirements

-   Must not significantly delay access to content.
-   Should only appear on initial page load where appropriate.
-   Respect reduced-motion preferences.

------------------------------------------------------------------------

# 8. Navigation

## Desktop

Navigation contains:

-   SAVORA logo
-   MENU
-   STORY
-   EXPERIENCE
-   RESERVATION

Reservation should be visually emphasized.

## Mobile

Use:

-   SAVORA logo
-   Menu trigger

Opening the mobile menu should use a full-screen or large overlay.

## Behavior

Initial hero navigation:

-   Transparent background
-   Light text

After scrolling:

-   Transition into a solid or translucent background appropriate to the
    current section.
-   Maintain readability.

------------------------------------------------------------------------

# 9. Hero Section

## Objective

Immediately communicate:

-   Luxury
-   Restaurant identity
-   Cuisine
-   Atmosphere

## Layout

Full viewport:

`100vh`

Primary background:

Cinematic restaurant or food photography.

Content:

**SAVORA**

**Modern Indonesian Dining**

Supporting CTA:

**Discover the Table**

Secondary CTA:

**Reserve a Table**

## Animation

On page load:

1.  Image slowly scales from approximately 1.05 to 1.0.
2.  Dark overlay subtly fades into place.
3.  Logo fades upward.
4.  Heading reveals with staggered motion.
5.  CTA appears last.

## Motion Style

Slow and controlled.

Avoid fast or bouncy animation.

------------------------------------------------------------------------

# 10. Philosophy Section

## Background

Warm Ivory.

## Main Heading

**Indonesia, Reimagined.**

## Content

Short brand statement explaining that SAVORA takes inspiration from
Indonesia's ingredients, traditions, regions, and culinary heritage
while applying modern fine-dining techniques.

## Layout

Editorial asymmetrical layout.

Example:

-   Large heading on one side.
-   Supporting paragraph on the other.
-   Photography offset below or beside the content.

## Animation

-   Text reveal on scroll.
-   Image clip-path reveal.
-   Subtle image parallax.

------------------------------------------------------------------------

# 11. Signature Dish Section

## Background

Dark Olive.

## Objective

Make food photography the visual centerpiece.

## Example Dish

**Rendang Noir**

Supporting description:

Slow-cooked beef · Smoked coconut · Andaliman

Price:

`Rp 285K`

## Layout

Large cinematic dish image with editorial typography.

## Interaction

As the user scrolls:

-   Image scales subtly.
-   Text moves at a different speed.
-   Decorative gold elements move independently.
-   Optional horizontal movement can be introduced.

## Important

Food image must remain the primary visual focus.

------------------------------------------------------------------------

# 12. Menu Section

## Background

Warm Ivory.

## Design Direction

Avoid standard restaurant card grids.

Use an editorial menu layout.

Categories:

### Starters

-   Dish 01
-   Dish 02
-   Dish 03

### Main

-   Dish 01
-   Dish 02
-   Dish 03

### Dessert

-   Dish 01
-   Dish 02
-   Dish 03

## Hover Interaction

Desktop:

When hovering over a dish name:

-   Corresponding food image appears.
-   Image follows or reacts to cursor movement.
-   Dish name changes subtly in typography or gold accent.

## Mobile

Replace cursor-following interaction with:

-   Tap-to-preview
-   Horizontal image carousel
-   Accordion interaction

------------------------------------------------------------------------

# 13. Dining Experience Section

## Objective

Sell the atmosphere, not only the food.

## Main Heading

**An Evening to Remember.**

## Experience Categories

### 01 --- The Dining Room

An intimate dining environment inspired by Indonesian materials,
textures, and warm natural tones.

### 02 --- The Chef's Table

A closer look into the kitchen, ingredients, and techniques behind
SAVORA's menu.

### 03 --- Private Dining

An intimate setting designed for special celebrations and private
occasions.

## Visual

Use large cinematic photography.

## Animation

Cards or panels transition as the user scrolls.

Recommended behavior:

-   Pin section.
-   Change active experience.
-   Image transitions.
-   Text transitions.

Animation must remain subtle and luxurious.

------------------------------------------------------------------------

# 14. Restaurant Story

## Main Heading

**Rooted in Heritage. Created for Today.**

## Content

Tell SAVORA's origin story.

Focus on:

-   Indonesian culinary heritage.
-   Local ingredients.
-   Modern technique.
-   Respect for traditional flavors.
-   Contemporary presentation.

## Layout

Editorial magazine-style layout.

Possible composition:

-   Large chef photograph.
-   Smaller ingredient photograph.
-   Story copy.
-   Pull quote.

## Animation

Images use staggered reveal.

Text uses masked or line-based reveal.

------------------------------------------------------------------------

# 15. Reservation Section

## Objective

Primary conversion point.

## Background

Deep Brown.

## Main Heading

**Your Table Awaits.**

## Reservation Form

Fields:

-   Date
-   Guests
-   Time

Primary CTA:

**Reserve a Table**

Optional supporting information:

-   Opening hours
-   Location
-   Contact

## UX Requirements

-   Form must be easy to understand.
-   Required fields must be clearly indicated.
-   Validation errors must be accessible.
-   CTA must remain visually prominent.
-   Mobile form must be optimized for touch.

## Future Integration

The frontend should be structured so the reservation form can later
connect to:

-   Reservation API
-   Restaurant booking platform
-   Custom backend

------------------------------------------------------------------------

# 16. Footer

## Content

**SAVORA**

Modern Indonesian Dining

Location:

Jakarta, Indonesia

Links:

-   Menu
-   Story
-   Experience
-   Reservation
-   Instagram
-   Contact

Copyright:

`© 2026 SAVORA`

## Design

Minimal.

Large whitespace.

Small typography.

Muted gold details.

------------------------------------------------------------------------

# 17. Motion & Interaction System

Animation is a major part of the product identity.

The goal is not to maximize animation count.

The goal is to create **cinematic continuity**.

------------------------------------------------------------------------

## 17.1 Smooth Scrolling

Recommended:

**Lenis**

Purpose:

-   Fluid scrolling.
-   Better transition between sections.
-   More cinematic movement.

------------------------------------------------------------------------

## 17.2 GSAP

Recommended:

**GSAP + ScrollTrigger**

Use for:

-   Scroll-based reveals.
-   Image scaling.
-   Parallax.
-   Horizontal scrolling.
-   Text animation.
-   Section pinning.
-   Clip-path transitions.

------------------------------------------------------------------------

## 17.3 Image Reveal

Use:

-   `clip-path`
-   scale
-   opacity

Recommended sequence:

1.  Container starts clipped.
2.  Image slightly oversized.
3.  Clip opens.
4.  Image scales into final position.

------------------------------------------------------------------------

## 17.4 Text Reveal

Use masked line reveal.

Example:

``` text
Indonesia,
Reimagined.
```

Each line enters sequentially.

Avoid excessive letter-by-letter animations.

------------------------------------------------------------------------

## 17.5 Magnetic Buttons

Primary CTA can have a subtle magnetic effect.

Interaction:

-   Cursor approaches.
-   Button moves slightly toward cursor.
-   Button returns smoothly when cursor leaves.

Maximum movement should remain restrained.

------------------------------------------------------------------------

## 17.6 Custom Cursor

Desktop only.

Default:

Small circular cursor.

Interactive elements:

-   Cursor expands.
-   Gold accent appears.
-   Optional text such as `VIEW` or `EXPLORE`.

Disable or simplify on:

-   Touch devices
-   Reduced-motion users

------------------------------------------------------------------------

## 17.7 Page Transitions

If multiple pages are implemented:

Transition should feel like:

-   Fade
-   Mask
-   Image continuation
-   Slow crossfade

Avoid flashy transitions.

------------------------------------------------------------------------

# 18. Responsive Design

The website must support:

-   Desktop
-   Tablet
-   Mobile

## Desktop

Prioritize:

-   Large photography
-   Editorial composition
-   Cursor interactions
-   Horizontal sections
-   Advanced animation

## Mobile

Prioritize:

-   Performance
-   Readability
-   Touch interaction
-   Fast access to reservation
-   Simplified animation

Desktop-only interactions such as cursor-following images must have
mobile alternatives.

------------------------------------------------------------------------

# 19. Accessibility

Requirements:

-   Semantic HTML.
-   Keyboard navigable navigation.
-   Visible focus states.
-   Sufficient text contrast.
-   Descriptive image alt text.
-   Accessible form labels.
-   Proper heading hierarchy.
-   Respect `prefers-reduced-motion`.
-   Avoid animation that blocks navigation.
-   Interactive elements must have adequate touch targets.

------------------------------------------------------------------------

# 20. Performance Requirements

## Core Requirements

Target:

-   Fast initial load.
-   Optimized images.
-   Lazy loading for below-the-fold images.
-   Responsive image formats.
-   Minimal JavaScript execution during idle time.
-   Avoid unnecessary animation loops.

## Image Strategy

Use:

-   WebP or AVIF where supported.
-   Responsive image sizes.
-   Lazy loading.
-   Proper aspect ratios to prevent layout shift.

## Animation Performance

Prefer:

-   `transform`
-   `opacity`

Avoid heavy animation of:

-   width
-   height
-   top
-   left
-   expensive filters

unless necessary.

------------------------------------------------------------------------

# 21. SEO

## Metadata

Title:

**SAVORA --- Modern Indonesian Dining**

Description:

A modern Indonesian fine-dining experience where heritage, contemporary
technique, and refined hospitality meet.

## Open Graph

Include:

-   OG title
-   OG description
-   OG image
-   Site URL

## Structured Data

Implement Restaurant structured data where appropriate.

Recommended fields:

-   Name
-   Address
-   Telephone
-   Opening hours
-   Price range
-   Cuisine
-   URL
-   Image

------------------------------------------------------------------------

# 22. Recommended Tech Stack

## Frontend

-   Next.js
-   TypeScript
-   React
-   Tailwind CSS

## Animation

-   GSAP
-   ScrollTrigger
-   Lenis

## Icons

-   Lucide React

## Image Optimization

-   Next.js Image
-   WebP / AVIF

## Deployment

Recommended:

-   Vercel

------------------------------------------------------------------------

# 23. Component Architecture

Suggested structure:

``` text
src/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── navigation/
│   │   ├── Navbar.tsx
│   │   └── MobileMenu.tsx
│   │
│   ├── hero/
│   │   └── Hero.tsx
│   │
│   ├── philosophy/
│   │   └── Philosophy.tsx
│   │
│   ├── menu/
│   │   ├── MenuSection.tsx
│   │   └── MenuItem.tsx
│   │
│   ├── experience/
│   │   └── Experience.tsx
│   │
│   ├── story/
│   │   └── Story.tsx
│   │
│   ├── reservation/
│   │   └── Reservation.tsx
│   │
│   ├── footer/
│   │   └── Footer.tsx
│   │
│   └── motion/
│       ├── Reveal.tsx
│       ├── Parallax.tsx
│       └── SmoothScroll.tsx
│
├── data/
│   ├── menu.ts
│   └── experience.ts
│
└── lib/
    └── utils.ts
```

------------------------------------------------------------------------

# 24. Content Requirements

The MVP requires:

## Brand

-   SAVORA logo/wordmark.
-   Brand tagline.
-   Brand philosophy.

## Photography

Minimum recommended:

-   1 hero image.
-   2--3 restaurant interior images.
-   4--6 food images.
-   1 chef image.
-   2--3 ingredient/detail images.

## Menu

Minimum:

-   3 starters.
-   5 main dishes.
-   3 desserts.
-   2 beverages.

## Experience

Minimum:

-   Dining Room.
-   Chef's Table.
-   Private Dining.

------------------------------------------------------------------------

# 25. User Journey

## Primary Journey

``` text
Landing
   ↓
Hero
   ↓
Brand Philosophy
   ↓
Signature Dish
   ↓
Menu
   ↓
Dining Experience
   ↓
Reservation
   ↓
Booking
```

## Alternative Journey

``` text
Landing
   ↓
Hero
   ↓
Menu
   ↓
Dish Discovery
   ↓
Reservation
```

The reservation CTA should remain accessible throughout the experience.

------------------------------------------------------------------------

# 26. Functional Requirements

  ID      Requirement                                     Priority
  ------- ----------------------------------------------- ----------
  FR-01   User can navigate between homepage sections     Must
  FR-02   User can view restaurant philosophy             Must
  FR-03   User can view menu categories                   Must
  FR-04   User can explore dish information               Must
  FR-05   User can view dining experiences                Must
  FR-06   User can access reservation form                Must
  FR-07   Reservation fields validate input               Must
  FR-08   Website works responsively                      Must
  FR-09   Animations work smoothly on supported devices   Must
  FR-10   Reduced-motion preference is respected          Must
  FR-11   Navigation works with keyboard                  Should
  FR-12   Restaurant structured data is implemented       Should

------------------------------------------------------------------------

# 27. Non-Functional Requirements

  Category          Requirement
  ----------------- ---------------------------------------------
  Performance       Fast page load and optimized media
  Accessibility     WCAG-oriented implementation
  Responsive        Mobile, tablet, desktop
  SEO               Semantic structure and metadata
  Maintainability   Component-based architecture
  Animation         GPU-friendly transforms and opacity
  Security          No sensitive information stored client-side
  Scalability       Reservation backend can be integrated later

------------------------------------------------------------------------

# 28. Design Principles

## Principle 1 --- Less, But Better

Every element must have a purpose.

## Principle 2 --- Photography Leads

Food and atmosphere should remain the visual hero.

## Principle 3 --- Motion Has Meaning

Animation should guide attention, communicate hierarchy, or create
atmosphere.

## Principle 4 --- Luxury Requires Restraint

Do not overuse:

-   Gold
-   Shadows
-   Gradients
-   Glass effects
-   Huge animation
-   Decorative elements

## Principle 5 --- Editorial Composition

Use asymmetric layouts and intentional whitespace.

## Principle 6 --- Mobile Is Not an Afterthought

The mobile experience must preserve the brand feeling while simplifying
complex interactions.

------------------------------------------------------------------------

# 29. Success Metrics

Because this is primarily a portfolio / brand experience project,
success is evaluated through:

### Visual Quality

-   Looks premium at first glance.
-   Strong typography.
-   High-quality photography.
-   Consistent color system.

### UX

-   Navigation is intuitive.
-   Reservation CTA is obvious.
-   Content hierarchy is clear.
-   Mobile interaction remains comfortable.

### Technical Quality

-   Responsive implementation.
-   Smooth animation.
-   Good performance.
-   Clean component architecture.
-   Accessible interaction.

### Brand Perception

Target user reaction:

> "This feels like a real luxury restaurant."

rather than:

> "This looks like a restaurant template."

------------------------------------------------------------------------

# 30. MVP Definition

The first production-ready version must contain:

-   [x] Hero
-   [x] Navigation
-   [x] Philosophy
-   [x] Signature Dish
-   [x] Menu
-   [x] Dining Experience
-   [x] Restaurant Story
-   [x] Reservation
-   [x] Footer
-   [x] Responsive layout
-   [x] GSAP animations
-   [x] Smooth scrolling
-   [x] Image optimization
-   [x] Basic SEO
-   [x] Accessibility foundation

------------------------------------------------------------------------

# 31. Future Enhancements

Potential Phase 2 features:

-   Real reservation backend.
-   CMS for menu management.
-   Online reservation confirmation.
-   Google Maps integration.
-   Instagram feed.
-   Private dining inquiry.
-   Multi-language support.
-   Chef's tasting menu.
-   Seasonal menu system.
-   Restaurant events.
-   Gift card system.
-   Advanced page transitions.
-   Interactive ingredient map of Indonesia.

------------------------------------------------------------------------

# 32. Final Product Vision

SAVORA should feel like a digital extension of the restaurant itself.

The experience should communicate:

**Warmth through color.**\
**Luxury through typography.**\
**Craftsmanship through photography.**\
**Heritage through storytelling.**\
**Modernity through interaction.**\
**Confidence through restraint.**

The final website should not simply tell visitors that SAVORA is a
luxury restaurant.

**The website itself should make them feel it.**
