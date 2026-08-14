# DESIGN.md --- SAVORA

## Modern Indonesian Dining --- Design System & UI/UX Rules

**Version:** 1.0\
**Status:** Design Locked for Development\
**Brand:** SAVORA\
**Design Direction:** Cinematic Luxury Editorial\
**Primary Goal:** Prevent visual drift and inconsistent AI-generated
implementation.

------------------------------------------------------------------------

# 1. DESIGN NORTH STAR

SAVORA must feel like a **real premium Indonesian fine-dining brand**,
not a generic restaurant template.

The visual hierarchy is:

1.  Photography
2.  Typography
3.  Whitespace
4.  Layout
5.  Subtle motion
6.  Decorative details

The design must communicate:

> **Quiet luxury, Indonesian heritage, contemporary craftsmanship.**

The website should feel expensive because of **restraint**, not because
it contains many effects.

------------------------------------------------------------------------

# 2. ABSOLUTE DESIGN RULES

These rules are mandatory.

## DO

-   Use large editorial typography.
-   Use generous whitespace.
-   Use cinematic photography.
-   Use warm neutral colors.
-   Use asymmetrical layouts intentionally.
-   Use muted gold only as an accent.
-   Use subtle GSAP transitions.
-   Maintain strong visual hierarchy.
-   Keep UI elements minimal.
-   Let photography dominate food-related sections.
-   Preserve consistent spacing and typography.
-   Use animation to support storytelling.

## DO NOT

-   Do not use glassmorphism.
-   Do not use neon colors.
-   Do not use bright gradients.
-   Do not use excessive gold.
-   Do not use excessive rounded cards.
-   Do not use SaaS-style dashboards.
-   Do not use generic restaurant template layouts.
-   Do not use excessive drop shadows.
-   Do not use bouncing animations.
-   Do not use cartoonish icons.
-   Do not use excessive blur effects.
-   Do not use random decorative shapes.
-   Do not use excessive borders.
-   Do not animate everything.
-   Do not use 3D elements unless explicitly requested.
-   Do not introduce new colors without approval.
-   Do not change the typography system without approval.

------------------------------------------------------------------------

# 3. BRAND CHARACTER

SAVORA is:

-   Elegant
-   Mature
-   Warm
-   Refined
-   Contemporary
-   Intimate
-   Artistic
-   Confident

SAVORA is NOT:

-   Playful
-   Futuristic
-   Cyberpunk
-   Minimalist-tech
-   Corporate
-   Casual
-   Colorful
-   Youth-oriented

------------------------------------------------------------------------

# 4. COLOR SYSTEM

Use only the following primary palette.

  Token       Hex         Usage
  ----------- ----------- --------------------------
  `--ivory`   `#F3EEE5`   Primary light background
  `--brown`   `#211914`   Primary dark background
  `--olive`   `#293126`   Feature sections
  `--gold`    `#B59A68`   Accent
  `--beige`   `#D8CCBA`   Secondary neutral

## Color Ratios

Recommended approximate visual distribution:

-   Ivory: 45--55%
-   Brown: 25--30%
-   Olive: 10--20%
-   Beige: 5--10%
-   Gold: 2--5%

Gold must remain an accent.

### Gold Usage

Allowed:

-   Thin divider lines
-   Small labels
-   CTA accents
-   Hover states
-   Decorative typography details
-   Small icons

Not allowed:

-   Full gold backgrounds
-   Large gold text blocks
-   Gold gradients
-   Gold borders around every component

------------------------------------------------------------------------

# 5. TYPOGRAPHY SYSTEM

## Display Font

Primary:

**Cormorant Garamond**

Fallback:

**Playfair Display**

Use for:

-   Hero title
-   Major section headings
-   Dish names
-   Brand statements
-   Editorial quotes

## Sans Font

Primary:

**Manrope**

Fallback:

**Inter**

Use for:

-   Navigation
-   Body text
-   Buttons
-   Labels
-   Form fields
-   Metadata
-   Small UI text

------------------------------------------------------------------------

# 6. TYPOGRAPHY SCALE

Recommended desktop scale:

  Element                  Size
  ----------------- -----------
  Hero heading        96--160px
  Major heading        64--96px
  Section heading      48--72px
  Subheading           28--40px
  Dish title           28--42px
  Body                 16--18px
  Small text           11--14px
  Navigation           11--13px

Mobile scale should be reduced proportionally.

Do not allow headings to become visually cramped.

------------------------------------------------------------------------

# 7. TYPOGRAPHY RULES

Headings:

-   Serif
-   Light to regular weight
-   Tight but readable line-height
-   Editorial composition
-   Avoid excessive boldness

Body:

-   Sans-serif
-   Regular weight
-   Comfortable line-height
-   Maximum readable line width

Navigation:

-   Uppercase
-   Small
-   Letter spacing approximately `0.12em–0.2em`

Labels:

-   Uppercase
-   Small
-   High letter spacing

Example:

``` text
THE EXPERIENCE
```

not:

``` text
The Experience
```

------------------------------------------------------------------------

# 8. LOGO / WORDMARK

The SAVORA wordmark must be simple.

Recommended appearance:

``` text
S A V O R A
```

Characteristics:

-   Serif
-   Elegant
-   High letter spacing
-   No icon required for MVP

Do not create:

-   Shield logos
-   Chef hats
-   Fork/spoon logos
-   Circular restaurant badges
-   Generic food icons

The wordmark itself should carry the identity.

------------------------------------------------------------------------

# 9. GRID SYSTEM

## Desktop

Use a 12-column grid.

Recommended:

-   Max content width: 1440px
-   Side padding: 48--80px
-   Column gap: 20--32px

## Tablet

Use:

-   8-column grid
-   Side padding: 32--48px

## Mobile

Use:

-   4-column grid
-   Side padding: 20--24px

------------------------------------------------------------------------

# 10. LAYOUT PHILOSOPHY

The website should use **editorial asymmetry**.

Avoid placing every section into:

``` text
[ CARD ] [ CARD ] [ CARD ]
```

Instead use:

``` text
[ LARGE CONTENT ]

             [ SMALL CONTENT ]
```

or:

``` text
[ IMAGE ]

                  [ HEADING ]
                  [ TEXT ]
```

or:

``` text
[ TEXT ]              [ LARGE IMAGE ]
```

Layouts should feel composed rather than algorithmically symmetrical.

------------------------------------------------------------------------

# 11. WHITESPACE

Whitespace is a core luxury element.

Desktop sections should generally have:

-   120--200px vertical spacing

Major sections may use:

-   180--280px

Mobile:

-   80--120px

Do not compress sections simply to fit more content on screen.

------------------------------------------------------------------------

# 12. HERO DESIGN

Hero must occupy approximately:

**100vh**

Structure:

``` text
┌─────────────────────────────────────────────┐
│ SAVORA             MENU STORY EXPERIENCE   │
│                                  RESERVE    │
│                                             │
│                                             │
│                  SAVORA                     │
│             Modern Indonesian               │
│                  Dining                     │
│                                             │
│             Discover the Table              │
│                                             │
└─────────────────────────────────────────────┘
```

Hero image:

-   Cinematic
-   Warm
-   Dark enough for readable text
-   Premium photography
-   No visible stock-photo watermark

Hero must not contain:

-   Multiple cards
-   Pricing
-   Large UI panels
-   Excessive decorative graphics

------------------------------------------------------------------------

# 13. IMAGE ART DIRECTION

Photography is critical.

## Food Photography

Characteristics:

-   Fine-dining plating
-   Dark cinematic background
-   Natural shadows
-   Warm highlights
-   High-end editorial photography
-   Shallow depth of field
-   Premium ceramic/tableware
-   Controlled composition

Avoid:

-   Oversaturated food
-   Casual smartphone photography
-   Generic restaurant stock images
-   Excessive props
-   Artificial-looking food
-   Bright white backgrounds for every dish

## Restaurant Photography

Characteristics:

-   Warm lighting
-   Natural materials
-   Wood
-   Stone
-   Linen
-   Dark olive elements
-   Brass/muted gold details
-   Intimate atmosphere

Avoid:

-   Excessively futuristic interiors
-   Neon lighting
-   Generic hotel lobby aesthetics
-   Excessive marble
-   Overly glossy interiors

------------------------------------------------------------------------

# 14. IMAGE TREATMENT

Images may use:

-   Subtle dark overlays
-   Gentle scale animation
-   Clip-path reveals
-   Soft parallax
-   Slight grain if necessary

Do not use:

-   Heavy filters
-   Excessive blur
-   Strong color grading that destroys food colors
-   Fake lens effects
-   Excessive glow

------------------------------------------------------------------------

# 15. SECTION DESIGN

## Philosophy

Background:

`#F3EEE5`

Heading:

Large serif.

Composition:

-   Asymmetrical
-   Editorial
-   Large whitespace

------------------------------------------------------------------------

## Signature Dish

Background:

`#293126`

Composition:

Large food image + editorial text.

Accent:

Muted gold.

The food photograph should occupy approximately 50--65% of the visual
area.

------------------------------------------------------------------------

## Menu

Background:

`#F3EEE5`

Use typography-driven menu.

Avoid standard cards.

Example:

``` text
STARTERS

01  Smoked Scallop
02  Crispy Cassava
03  Forest Mushroom

────────────────────────

MAINS

01  Rendang Noir
02  Charred Grouper
03  Ember Duck
```

------------------------------------------------------------------------

## Experience

Background may alternate between:

-   Brown
-   Olive
-   Photography

Use large image panels.

------------------------------------------------------------------------

## Story

Use editorial composition.

Large image:

40--60% of section.

Text:

40--60%.

Do not use a standard centered text block.

------------------------------------------------------------------------

## Reservation

Background:

`#211914`

Heading:

Large serif.

CTA:

Muted gold accent.

The section should feel like a final invitation rather than a generic
form.

------------------------------------------------------------------------

# 16. BUTTON SYSTEM

## Primary Button

Style:

-   Minimal
-   Rectangular or subtly rounded
-   No excessive radius
-   Strong typography
-   Muted gold accent

Recommended:

``` text
RESERVE A TABLE  →
```

## Secondary Button

Text-based or outlined.

Example:

``` text
DISCOVER THE TABLE
```

## Button Radius

Recommended:

`0px–4px`

Avoid:

`999px`

Pill buttons do not fit the primary luxury direction.

------------------------------------------------------------------------

# 17. FORM DESIGN

Reservation form must feel premium and minimal.

Use:

-   Thin bottom borders
-   Serif/sans typography contrast
-   Large input area
-   Minimal labels

Example:

``` text
DATE
────────────────────────

GUESTS
────────────────────────

TIME
────────────────────────

             RESERVE A TABLE
```

Avoid:

-   Large boxed inputs
-   Heavy shadows
-   Colorful dropdowns
-   Generic Bootstrap form styling

------------------------------------------------------------------------

# 18. NAVIGATION DESIGN

Desktop navigation:

-   Transparent over hero.
-   Small uppercase labels.
-   Generous letter spacing.
-   Minimal logo.

After scrolling:

-   Subtle background transition.
-   No giant navbar expansion.

Reservation button:

-   Most visually prominent navigation action.

------------------------------------------------------------------------

# 19. MOBILE NAVIGATION

Mobile should use a clean menu trigger.

Recommended:

``` text
SAVORA                         MENU
```

When opened:

Full-screen dark overlay.

Menu items:

``` text
MENU

STORY

EXPERIENCE

RESERVATION
```

Large serif typography.

Use generous vertical spacing.

------------------------------------------------------------------------

# 20. DECORATIVE ELEMENTS

Allowed:

-   Thin gold rules
-   Small numbering
-   Tiny labels
-   Minimal dots
-   Subtle line decorations
-   Small typographic markers

Example:

``` text
01 ─────────────
```

Decorations must support hierarchy.

Never add decoration merely to fill empty space.

------------------------------------------------------------------------

# 21. BORDER SYSTEM

Borders should be subtle.

Recommended:

``` css
border: 1px solid rgba(...)
```

Use low-contrast lines.

Avoid:

-   Thick borders
-   Gold borders everywhere
-   Card outlines around every section

------------------------------------------------------------------------

# 22. SHADOW SYSTEM

Use shadows sparingly.

Photography should rely on:

-   Natural lighting
-   Contrast
-   Composition

UI should generally use little or no shadow.

Avoid obvious:

``` text
box-shadow: 0 20px 50px ...
```

on every component.

------------------------------------------------------------------------

# 23. BORDER RADIUS

Primary design direction:

-   Images: 0--4px
-   Buttons: 0--4px
-   Inputs: 0--4px
-   Cards: Prefer no card container

Rounded corners should never dominate the visual language.

------------------------------------------------------------------------

# 24. ANIMATION PRINCIPLES

Animation must feel:

**Slow + Elegant + Intentional**

Not:

**Fast + Bouncy + Playful**

Recommended easing:

-   `power2.out`
-   `power3.out`
-   `power4.out`
-   `expo.out`

Avoid:

-   Bounce
-   Elastic
-   Random spring effects
-   Excessive rotation

------------------------------------------------------------------------

# 25. ANIMATION TIMING

Recommended:

### Micro interaction

`200–400ms`

### UI transition

`400–700ms`

### Image reveal

`800–1400ms`

### Hero entrance

`1000–1800ms`

### Section storytelling

`800–1600ms`

Use stagger carefully.

------------------------------------------------------------------------

# 26. SCROLL ANIMATION

Recommended sequence:

``` text
Scroll
 ↓
Section enters viewport
 ↓
Heading reveals
 ↓
Image reveals
 ↓
Supporting text follows
```

Do not animate all elements simultaneously.

Use visual hierarchy.

------------------------------------------------------------------------

# 27. PARALLAX

Parallax should be subtle.

Recommended movement:

`10–60px`

Avoid extreme parallax that causes:

-   Motion sickness
-   Layout instability
-   Distracting movement

------------------------------------------------------------------------

# 28. HORIZONTAL SCROLL SECTION

Optional premium interaction.

Use for:

**Flavors of Indonesia**

Example:

``` text
SUMATRA → JAVA → BALI → SULAWESI → PAPUA
```

Vertical scroll drives horizontal content.

The section should remain understandable without animation.

Mobile may use horizontal swipe instead.

------------------------------------------------------------------------

# 29. CUSTOM CURSOR

Desktop only.

Default:

Small circle.

Hover interactive image:

``` text
VIEW
```

Hover menu item:

``` text
EXPLORE
```

Hover CTA:

Cursor can subtly expand.

Do not make the cursor huge.

Do not use custom cursor on mobile.

------------------------------------------------------------------------

# 30. MICRO-INTERACTIONS

Allowed:

-   Button magnetic movement
-   Image scale on hover
-   Text underline reveal
-   Gold accent transition
-   Cursor expansion
-   Menu image preview
-   Navigation opacity changes

Avoid:

-   Spinning cards
-   Shaking buttons
-   Flashing elements
-   Large hover jumps

------------------------------------------------------------------------

# 31. RESPONSIVE BEHAVIOR

## Desktop

Full interaction system enabled.

## Tablet

Reduce:

-   Animation distance
-   Typography scale
-   Horizontal compositions

## Mobile

Simplify:

-   Cursor effects removed
-   Complex hover interactions converted to tap
-   Horizontal scroll becomes swipe
-   Large typography reduced
-   Navigation becomes full-screen menu

The mobile version must not simply be a shrunk desktop layout.

------------------------------------------------------------------------

# 32. ACCESSIBILITY DESIGN

Must support:

-   Keyboard focus
-   Screen readers
-   Reduced motion
-   Sufficient contrast
-   Touch targets
-   Semantic HTML

Focus state:

Use a visible muted-gold or high-contrast outline.

Do not remove browser focus without replacing it.

------------------------------------------------------------------------

# 33. REDUCED MOTION

When:

``` css
prefers-reduced-motion: reduce
```

The website should:

-   Disable smooth scrolling.
-   Disable large parallax.
-   Reduce transition duration.
-   Disable cursor effects.
-   Simplify entrance animations.

Content must remain fully accessible.

------------------------------------------------------------------------

# 34. COMPONENT DESIGN RULES

Every component should have a clear purpose.

Recommended components:

-   Navbar
-   MobileMenu
-   Hero
-   SectionHeading
-   Philosophy
-   SignatureDish
-   MenuList
-   MenuItem
-   Experience
-   Story
-   Reservation
-   Footer
-   CustomCursor
-   Reveal
-   Parallax
-   SmoothScroll

Do not create components solely for decorative wrappers.

------------------------------------------------------------------------

# 35. DESIGN TOKENS

Use centralized tokens.

Example:

``` css
:root {
  --color-ivory: #F3EEE5;
  --color-brown: #211914;
  --color-olive: #293126;
  --color-gold: #B59A68;
  --color-beige: #D8CCBA;

  --font-display: "Cormorant Garamond", serif;
  --font-body: "Manrope", sans-serif;

  --container-max: 1440px;

  --space-section: clamp(5rem, 12vw, 12rem);

  --radius-sm: 4px;

  --ease-luxury: cubic-bezier(0.16, 1, 0.3, 1);
}
```

Do not scatter arbitrary values throughout the project when a design
token exists.

------------------------------------------------------------------------

# 36. CONTENT DESIGN

Copy should be concise.

Preferred:

> Indonesia, Reimagined.

> Rooted in Heritage. Created for Today.

> An Evening to Remember.

Avoid:

> Welcome to SAVORA, where we offer the best and most delicious
> Indonesian food for everyone.

Luxury brands communicate with fewer words.

------------------------------------------------------------------------

# 37. AI IMPLEMENTATION RULES

When an AI coding agent modifies the project, it MUST follow this
hierarchy:

``` text
DESIGN.md
    ↓
PRD.md
    ↓
Existing component architecture
    ↓
Implementation request
```

If a new implementation conflicts with this design document:

**DESIGN.md takes priority for visual decisions.**

Do not invent a new visual direction.

------------------------------------------------------------------------

# 38. AI MUST NOT

The coding agent must not:

-   Change the color palette without explicit approval.
-   Replace serif typography with a different visual style.
-   Introduce gradients without approval.
-   Add glassmorphism.
-   Add excessive rounded cards.
-   Add excessive shadows.
-   Add neon colors.
-   Add random animations.
-   Add unnecessary 3D.
-   Add decorative elements without design purpose.
-   Convert the website into a generic SaaS layout.
-   Remove whitespace to fit more content.
-   Replace editorial layouts with generic card grids.
-   Make every section centered.
-   Add excessive UI chrome.
-   Add stock-looking placeholder graphics if proper imagery is
    available.

------------------------------------------------------------------------

# 39. AI SHOULD

The coding agent should:

-   Preserve existing design decisions.
-   Reuse design tokens.
-   Reuse animation utilities.
-   Keep interactions consistent.
-   Prefer subtle animation.
-   Optimize images.
-   Maintain responsive behavior.
-   Preserve accessibility.
-   Keep typography hierarchy consistent.
-   Use the established color palette.
-   Ask for approval before introducing major visual changes.

------------------------------------------------------------------------

# 40. PLACEHOLDER CONTENT RULE

If final assets are unavailable, placeholders must preserve the intended
composition.

Use:

-   Correct aspect ratios.
-   Correct image proportions.
-   Similar lighting.
-   Similar visual mood.

Do not use random colorful placeholder images that destroy the design.

------------------------------------------------------------------------

# 41. QUALITY BAR

Before considering a section complete, verify:

### Visual

-   [ ] Color palette is correct.
-   [ ] Typography hierarchy is correct.
-   [ ] Spacing feels premium.
-   [ ] Photography is high quality.
-   [ ] Layout is editorial.
-   [ ] No unnecessary decoration.

### Interaction

-   [ ] Animation is subtle.
-   [ ] Animation supports hierarchy.
-   [ ] Hover states are consistent.
-   [ ] Mobile behavior is intentional.

### Technical

-   [ ] Responsive.
-   [ ] Accessible.
-   [ ] Performance-conscious.
-   [ ] No layout shift.
-   [ ] No console errors.

------------------------------------------------------------------------

# 42. FINAL DESIGN CHECK

The following questions must all have a YES answer:

1.  Does the website immediately feel like a luxury restaurant?
2.  Does it feel specifically Indonesian rather than generic?
3.  Does the typography feel editorial?
4.  Is the photography the visual hero?
5.  Is gold used as an accent rather than a dominant color?
6.  Is there enough whitespace?
7.  Are animations subtle and cinematic?
8.  Does the layout avoid generic card grids?
9.  Does mobile still feel premium?
10. Would the site look credible as a real restaurant brand?

If the answer to any of these is **NO**, the implementation should be
revised before adding more features.

------------------------------------------------------------------------

# 43. FINAL DESIGN STATEMENT

SAVORA is not designed to impress through visual noise.

It is designed to feel **quietly expensive**.

The core formula is:

``` text
Cinematic Photography
        +
Editorial Typography
        +
Warm Indonesian Atmosphere
        +
Generous Whitespace
        +
Subtle Motion
        =
SAVORA
```

The implementation must preserve this formula across every page and
component.

**Do not make SAVORA louder. Make it more refined.**
