# QuantumMint 5D Holographic Design System

## Overview
Quantum-grade luxury sci-fi platform for AI-powered crypto creation on the Internet Computer. Deep space immersion with holographic depth, parallax dimensionality, and choreographed quantum particle effects. Every surface layered, every interaction glowing with intentional purpose.

## Design Direction
**Tone**: Maximalist-futuristic yet disciplined. Bold golden headings, quantum-inspired glows, deep black voids with dimensional cards floating through them. Never blurry, always readable. Zero compromise on legibility.

**Differentiation**: 5D holographic card layering, quantum light pulse animations on every interactive element, parallax depth on hover, animated particle backgrounds with realistic depth cues, and immersive wallpaper visuals that feel like quantum universes in motion.

## Color Palette (OKLCH)

| Token | OKLCH Value | Usage | Purpose |
|-------|------------|-------|---------|
| Deep Black | `0 0 0` | Background | Absolute void, energy baseline |
| Neon Gold | `0.80 0.20 85` | Primary headings, CTAs | Bold, readable, premium emphasis |
| Neon Cyan | `0.65 0.30 170` | Accents, depth cues | Interactive states, secondary highlights |
| Electric Magenta | `0.62 0.28 315` | Premium indicators | Secondary glow, premium badges |
| Dark Green | `0.40 0.22 150` | Subtle depth, zones | Secondary background layers |
| Bright Golden | `0.88 0.24 80` | Premium glows | Enhanced neon gold for intensity |
| Bright Cyan | `0.70 0.32 160` | Active states | Enhanced cyan for interaction |
| Holographic | `0.92 0.18 80` | Shimmer overlays | Light-bright for holographic scans |

## Typography

| Layer | Font | Weight | Usage |
|-------|------|--------|-------|
| Display | Orbitron | 700, 900 | All headings (h1–h6), logo, hero text |
| Body | Inter | 400, 500, 600, 700 | Body copy, labels, descriptions |
| Mono | JetBrains Mono | 400 | Code, values, technical details |

**Rules**: All headings are bold golden (`--neon-golden`) by default, crystal-clear against dark background. Never blurry. Body text is `--foreground` (`0.95 0.05 85`). High contrast guaranteed.

## Structural Zones

| Zone | Treatment | Depth | Purpose |
|------|-----------|-------|---------|
| Hero Header | `bg-background` + sci-fi grid overlay + quantum pulse | 0 | Orientation, brand presence |
| Feature Cards | `holographic-card` class + parallax layer on hover | +1 | Interactive modules, premium highlight |
| Dashboard Background | `sci-fi-grid-fine` + particle effect | 0 | Structure via subtle pattern |
| Modals/Overlays | `holographic-card` + backdrop blur + cyan border | +2 | Elevation above content |
| Footer | `bg-muted/20` + border-top-neon-cyan | -1 | Anchor, secondary info |
| Accent Elements | Golden glow + quantum pulse | Variable | Buttons, badges, highlights |

## Elevation & Depth

**3D Card System**:
- `.holographic-card`: Base semi-transparent card with blur, cyan border, inset light glow
- `.parallax-layer`: Adds `preserve-3d` context, lifts 20px on hover
- `.quantum-glow`: Multi-layer box-shadow creating quantum depth (golden + cyan + deep-golden)
- **Layering**: Cards appear to float above background, with distinct shadow hierarchy

**Parallax Rules**:
- Cards lift `translateZ(20px)` on `:hover`
- Smooth 0.3s easing maintains fluid interaction
- Inset shadows create internal depth (light edge detection)

## Animation & Motion

| Effect | Duration | Trigger | Purpose |
|--------|----------|---------|---------|
| `quantum-pulse` | 2.5s | On load | Subtle breathing effect for focal elements |
| `quantum-float` | 4s | On load | Gentle vertical float for cards |
| `quantum-glow` | 2s | On load | Pulsing glow intensity on loader elements |
| `holographic-shimmer` | 3s | On load | Diagonal sweep across cards + overlays |
| `cyber-scan` | 3s | On hover | Vertical scan line for premium interactions |

**Choreography**: No animations fight. Golden elements pulse, cyan elements shimmer, cards float and glow independently. Layer effects combine for cohesive motion storyboard.

## Component Patterns

| Pattern | Composition | Behavior |
|---------|-------------|----------|
| **Premium Button** | `.bg-neon-golden` + `.shadow-neon-golden` + `.quantum-glow-hover` + `.quantum-transition` | Glows on hover, grows slightly |
| **Feature Card** | `.holographic-card` + `.parallax-layer` + `.quantum-float` | Lifts on hover, glows, breathes |
| **Icon Accent** | `.text-neon-cyan` + `.drop-shadow-neon-cyan` | Cyan glow, readable |
| **Loading State** | `.radiant-loader` + `.animate-quantum-glow` | Golden → cyan pulse |
| **Premium Badge** | `.text-neon-magenta` + `.shadow-neon-magenta` + `.quantum-pulse` | Magenta glow, pulsing |

## Spacing & Rhythm

- **Base unit**: 0.5rem (8px)
- **Cards**: 1.5rem padding (internal), 2rem gap (between cards)
- **Typography**: 1rem leading (body), 1.2rem leading (headings)
- **Density**: Loose on hero (breathing room), moderate on dashboard (card grids), tight in modals

## Signature Detail

**Holographic Shimmer Overlay**: Every card and interactive zone features a diagonal holographic gradient that sweeps across at 3s intervals. Creates perpetual motion, premium feel, quantum-inspired aesthetic. Combines cyan + magenta gradients inset, never opaque.

**Quantum Glow Multi-Layer**: All primary elements use layered box-shadow (golden + cyan + deep-golden) creating depth illusion. On hover, intensity increases by 20%, making interaction tactile and responsive.

## Constraints & Anti-Patterns

- ❌ **No** flat gradients or purple defaults — gold + cyan + magenta only
- ❌ **No** blurry text on dark backgrounds — contrast enforced via OKLCH lightness (L ≥ 0.80 for text)
- ❌ **No** uniform spacing — varied density creates visual hierarchy
- ❌ **No** static cards — every card floats, glows, or pulses
- ❌ **No** bouncy animations — easing is smooth cubic-bezier, never elastic
- ✅ **Always** use semantic tokens (`--neon-golden`, etc.) — never raw hex
- ✅ **Always** layer box-shadows (glow + depth + inset) — never single effect
- ✅ **Always** preserve 3D context on interactive elements — `transform-style: preserve-3d`

## Production Ready

All tokens encoded as raw OKLCH `L C H` values in `:root` and `.dark`. Fonts self-hosted in `/public/assets/fonts/`. Tailwind utilities compiled. No arbitrary colors. No inline styles. Full accessibility via high contrast defaults.

## Exports

- **index.css**: OKLCH tokens, @font-face declarations, utility classes for glow, depth, animation
- **tailwind.config.js**: Holographic shadows, quantum keyframes, animation definitions
- **Typography**: Orbitron (display), Inter (body), JetBrains Mono (mono)
