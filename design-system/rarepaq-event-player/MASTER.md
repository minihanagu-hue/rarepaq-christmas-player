## Design System: Rarepaq Event Player

### Design Dials
- **Variance:** 4/10 — Balanced / Modern
- **Motion:** 2/10 — Subtle
- **Density:** 7/10 — Standard

### Pattern
- **Name:** App Shell (Sidebar + Filterable Data Table + Detail Panel)
- **Conversion Focus:** Internal application workflow — optimize for scan speed, keyboard navigation, and data density rather than marketing conversion.
- **CTA Placement:** Toolbar action buttons (no marketing hero or trial CTA)
- **Color Strategy:** High-contrast neutral surfaces, crisp 1px borders, semantic status badges
- **Sections:** Sidebar / Top Navigation > Filter & Search Bar > KPI / Status Strip > Primary Data Table > Detail Panel

### Style
- **Name:** Dark Mode (OLED)
- **Mode Support:** Light not-recommended | Dark supported
- **Keywords:** Dark theme, low light, high contrast, deep black, midnight blue, eye-friendly, OLED, night mode, power efficient
- **Best For:** Night-mode apps, coding platforms, entertainment, eye-strain prevention, OLED devices, low-light
- **Performance:** cost:low|drivers:none | **Accessibility:** risk:low|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion

### Colors
| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#1E1B4B` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#4338CA` | `--color-secondary` |
| On Secondary | `#FFFFFF` | `--color-on-secondary` |
| Accent/CTA | `#22C55E` | `--color-accent` |
| On Accent/CTA | `#0F172A` | `--color-on-accent` |
| Background | `#0F0F23` | `--color-background` |
| Foreground | `#F8FAFC` | `--color-foreground` |
| Card | `#1B1B30` | `--color-card` |
| Card Foreground | `#F8FAFC` | `--color-card-foreground` |
| Muted | `#27273B` | `--color-muted` |
| Muted Foreground | `#94A3B8` | `--color-muted-foreground` |
| Border | `#312E81` | `--color-border` |
| Destructive | `#EF4444` | `--color-destructive` |
| On Destructive | `#000000` | `--color-on-destructive` |
| Ring | `#FFFFFF` | `--color-ring` |

*Notes: Dark audio + play green*

### Typography
- **Heading:** Righteous
- **Body:** Poppins
- **Mood:** music, entertainment, fun, energetic, bold, performance
- **Best For:** Music platforms, entertainment, events, festivals, performers
- **Google Fonts:** https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Righteous&display=swap
- **CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Righteous&display=swap');
```

### Key Effects
Minimal glow (text-shadow: 0 0 10px), dark-to-light transitions, low white emission, high readability, visible focus

### Motion
**Scroll Reveal** (Subtle) — Trigger: scroll (viewport enter) | Duration: 300-400ms | Easing: `power1.out`
```js
gsap.from(el, { opacity: 0, y: 12, duration: 0.35, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
```
*Framework notes: Requires the ScrollTrigger plugin registered once via gsap.registerPlugin(ScrollTrigger); Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately*
- ✅ Keep the y offset small (8-16px) so it reads as a fade, not a slide
- ❌ Don't reveal below-the-fold content needed for SEO/crawlers as invisible-by-default without a no-JS fallback

### Avoid (Anti-patterns)
- Cluttered layout
- Poor audio player UX

### Pre-Delivery Checklist
- [ ] No emojis as icons (use SVG: Heroicons/Lucide)
- [ ] cursor-pointer on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard nav
- [ ] prefers-reduced-motion respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px



## Project implementation overrides

The existing Rarepaq identity overrides the generic purple audio palette and Latin font pairing above.

- Product: a live-event audio console, implemented in HTML, plain CSS and JavaScript.
- Keep all 13 audio files, six watercolor covers, eight activity presets and playback behavior.
- Default light palette: forest green #24513C, warm neutral #F5F4EF, ink #20362A, secondary text #5C6C60.
- Optional dark palette: forest background #101A14, surface #19271F, gold primary #EBD09A, ink #EDF3ED, secondary text #B6C7BB.
- Use system CJK sans-serif for controls and a local serif fallback for the album heading. No remote fonts or animation libraries.
- Desktop: player and stop controls beside activity presets and track list; no large marketing hero.
- Mobile: one column, persistent play / fade / stop dock with safe-area spacing. Advanced playback settings use native details disclosure.
- All icon controls have accessible names. Touch controls are at least 44 CSS pixels; most are 48.
- Show loading while audio is buffering, then display actual playing state. Keep play and pause icons synchronized in both controls.
- Retain single-song stopping on stage / story / award presets, pure-instrumental blessing loop and manual event changes.
- Verify light and dark text contrast, keyboard focus clearance, reduced-motion CSS and 375 / 768 / 1024 / 1440 responsive layouts.
