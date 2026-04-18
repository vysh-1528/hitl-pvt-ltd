# Design Brief

## Direction

**Corporate Blue Minimalism** — Professional IT/education company website with crisp light theme, cool blue accents, and refined minimalist aesthetic.

## Tone

Clean, trustworthy, professional tech identity with refined simplicity—every element serves clarity and confidence without decoration.

## Differentiation

Soft blue-accent gradient system on interactive elements, spacious card layouts with subtle depth, and smooth micro-animations create memorable, professional polish.

## Color Palette

| Token      | OKLCH         | Role                             |
|------------|---------------|----------------------------------|
| background | 0.99 0.005 260 | Crisp white—main content area    |
| foreground | 0.15 0.01 260 | Deep cool grey—primary text      |
| card       | 0.97 0.005 260 | Subtle off-white—elevated cards  |
| primary    | 0.45 0.2 265  | Professional blue—CTAs & accents |
| accent     | 0.55 0.15 265 | Lighter blue—secondary emphasis  |
| muted      | 0.92 0.01 260 | Light neutral—disabled states    |

## Typography

- Display: Space Grotesk — modern tech identity for headings and hero text
- Body: General Sans — clean, readable sans-serif for body and UI labels
- Scale: hero `text-6xl font-bold tracking-tight`, h2 `text-3xl font-bold`, label `text-sm font-semibold tracking-widest`, body `text-base`

## Elevation & Depth

Minimal shadow hierarchy: cards sit 2–4px above background with soft shadows; header and footer use subtle borders instead of shadows for clean composition.

## Structural Zones

| Zone    | Background       | Border        | Notes                                    |
|---------|------------------|---------------|------------------------------------------|
| Header  | bg-background    | border-b      | Clean divider, no elevated shadow        |
| Content | bg-background    | —             | Alternating bg-card & bg-background     |
| Cards   | bg-card          | subtle border | 6px radius, subtle shadow               |
| Footer  | bg-muted/10      | border-t      | Soft background, clear visual separation |

## Spacing & Rhythm

Large section gaps (3–4rem), generous card padding (1.5–2rem), tight heading tracking, consistent 4px/8px micro-spacing—spacious hierarchy without wasted whitespace.

## Component Patterns

- Buttons: Primary blue `bg-primary`, hover lift + shadow, 6px radius
- Cards: `bg-card` with subtle `shadow-subtle`, 6px radius, hover lift effect
- Badges: Soft blue background `bg-accent/20`, `text-accent`, 4px radius

## Motion

- Entrance: `animate-fade-in` (300ms) + `animate-slide-up` (400ms) for staggered sections
- Hover: `hover-lift` (transition-smooth, -4px y-offset + shadow)
- Decorative: `animate-pulse-subtle` for idle states; no bouncy animations

## Constraints

- Light theme only—no dark mode
- Max 3 primary colors (primary, accent, destructive)
- No gradients in backgrounds—only on buttons and text gradients
- Use semantic tokens exclusively; no arbitrary colors

## Signature Detail

Smooth gradient text on hero headings and subtle blue-to-lighter-blue linear gradients on primary CTAs—refined, professional, memorable polish.

