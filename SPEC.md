# SoundWave - Creative Sound Website

## Concept & Vision

SoundWave is an immersive audio experience platform that visualizes sound through fluid, organic animations. The website feels alive — like sound waves translated into light and motion. Every interaction produces ripples, pulses, and visual feedback that make users *feel* the audio rather than just see it.

## Design Language

### Aesthetic Direction
**Cosmic Sound Lab** — Deep space blacks with vibrant sound wave gradients (purple → cyan → magenta). Glass morphism panels floating in space, with elements that breathe and pulse like audio equipment indicators.

### Color Palette
- **Primary Background**: `#0a0a0f` (deep space black)
- **Secondary Background**: `#12121a` (elevated panels)
- **Glass Surface**: `rgba(255, 255, 255, 0.05)`
- **Gradient Start**: `#8b5cf6` (violet)
- **Gradient Middle**: `#06b6d4` (cyan)
- **Gradient End**: `#ec4899` (pink)
- **Text Primary**: `#ffffff`
- **Text Secondary**: `#94a3b8`

### Typography
- **Headings**: `Space Grotesk` (700) — futuristic, geometric
- **Body**: `Inter` (400, 500) — clean readability
- **Mono accents**: `JetBrains Mono` — for technical/audio elements

### Spatial System
- Base unit: 4px
- Section padding: 120px vertical
- Card padding: 32px
- Border radius: 16px (large), 8px (small)

### Motion Philosophy
- **Ambient**: Continuous subtle floating animations (transforms on Y axis, 6-8s duration)
- **Interactive**: Spring physics on hover (scale 1.02, 200ms), ripple effects on click
- **Reveals**: Staggered fade-up on scroll (opacity 0→1, translateY 30px→0, 600ms, 100ms stagger)
- **Sound waves**: Continuous sine wave animations using CSS/SVG

## Layout & Structure

### Hero Section
- Full viewport height
- Central animated sound wave visualization (SVG)
- Floating glass cards around the visualization
- Glowing gradient orb background that follows cursor subtly
- Headline with gradient text effect
- CTA buttons with glow effect

### Features Section
- 3-column grid on desktop, stack on mobile
- Each card has:
  - Glassmorphism background
  - Animated icon that responds to hover
  - Gradient border on hover
  - Floating effect (translateY oscillation)

### Sound Visualizer Section
- Interactive frequency bars (animated based on simulated audio)
- Glass container with reflection effect
- Play/pause button with ripple animation

### Testimonials
- Horizontal scroll carousel with snap points
- Cards with speaker avatars
- Gradient accents

### Footer
- Minimal, dark
- Social links with hover glow
- Gradient divider line

## Features & Interactions

### Core Features
1. **Hero Animation**: SVG sound wave that pulses continuously
2. **Cursor Follower**: Gradient orb that follows mouse with lag (60fps lerp)
3. **Glass Cards**: Frosted glass effect with backdrop blur
4. **Interactive Buttons**: Glow pulse on hover, scale on click
5. **Scroll Animations**: Elements reveal with stagger as they enter viewport
6. **Sound Wave Visualizer**: Animated bars simulating audio playback
7. **Floating Elements**: Continuous subtle bounce/float animation

### Interaction Details
- **Hover on cards**: Scale 1.02, border glow intensifies, slight lift shadow
- **Click on buttons**: Ripple effect from click point, scale down then up (press feedback)
- **Scroll**: Parallax on hero elements, fade-in on sections
- **Cursor**: Custom gradient follower with 50ms delay

### Edge Cases
- Reduced motion: Disable animations for `prefers-reduced-motion`
- Mobile: Disable cursor follower, simplify animations

## Component Inventory

### Button
- Default: Gradient background, white text, subtle glow
- Hover: Intensified glow, scale 1.02
- Active: Scale 0.98, darker shade
- Disabled: 50% opacity, no glow

### GlassCard
- Default: backdrop-blur-xl, bg-white/5, border border-white/10
- Hover: bg-white/10, border-white/20, shadow-2xl with color tint

### SoundWaveVisualizer
- Bars: Gradient fill, height animated with CSS keyframes
- Container: Glass effect with inner shadow
- Controls: Play/pause with animated icon morph

### GradientText
- Background: Linear gradient (violet → cyan → pink)
- Fill: transparent
- Background-clip: text

### Navbar
- Glass background on scroll
- Logo with subtle glow
- Links with underline slide animation

## Technical Approach

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom config for colors/animations
- **Animations**: CSS keyframes + Tailwind animate utilities
- **Icons**: Lucide React
- **Fonts**: Google Fonts via next/font

### Key Implementation Details
- Use `useEffect` for cursor follower logic
- Intersection Observer for scroll animations
- CSS custom properties for theme colors
- Framer Motion optional (CSS-first approach for performance)
