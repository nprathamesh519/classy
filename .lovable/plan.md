# Classy Castle — Luxury Restaurant App

Your brief is enormous (15+ pages, 3D restaurant explorer, AI concierge, rewards system, sound design, memory timeline). Shipping all of it in one pass would produce shallow, broken pages. I'll build it in phases so each surface actually feels five-star.

## Phase 1 — Foundation + Signature Pages (this build)

**Design system (locked to your brief)**

- Matte Black `#0B0B0B`, Royal Gold `#D4AF37`, Warm White, Soft Beige
- Cormorant Garamond (display) + Inter (body) via `<link>` in `__root.tsx`
- Glassmorphism tokens, gold-shine keyframes, luxury shadows, ambient particle layer
- Time-of-day theme variables (morning / afternoon / evening / night) auto-applied

**Cinematic shell**

- Opening sequence: dark screen → gold particles → castle logo reveal → doors open → hero
- Floating glass bottom nav (Home / Menu / Gallery / Rewards / Profile)
- Framer Motion page transitions (blur + gold particle sweep, no instant swaps)
- Lenis smooth scroll, ambient particle canvas, parallax layers

**Pages built in phase 1**

1. **Home** — cinematic hero with real restaurant hero image, animated stats counters, "Why Choose" glass cards, signature dish with orbiting ingredients + steam, "Why Visit Today" dynamic strip, time-based ambience
2. **Menu** — 3D-tilt glass cards, hover reveals ingredients/calories/chef notes, category tabs (Pizza, Chinese, South Indian, Punjabi, Mocktails, Coffee, Desserts)
3. **Experience** — interactive restaurant map (SVG floor plan, room hotspots, camera-zoom transitions to room detail panels with photos/story/book button)
4. **Gallery** — rotating 3D photo cube (React Three Fiber) + lightbox
5. **Contact + Reserve Table** — interactive seating map with glowing tables + confirmation confetti

**Tech**

- React Three Fiber + drei only where it earns its keep (gallery cube, signature dish orbit). Everything else is Framer Motion + GSAP — cheaper, smoother on mobile.
- Real photos: I'll use the storefront + dish photos you uploaded, generate additional hero/ambience images where needed.

## Phase 2 (next turn, after you approve phase 1)

Café, Events, Chef's Recommendation, Reviews, About (animated timeline), Customer Moments

## Phase 3

Rewards system + spin wheel + scratch card, Memory Timeline, AI Dining Concierge (Lovable AI Gateway), optional sound design with mute

## Not doing (unless you ask)

- Full 3D walkable restaurant (Google-Earth-style) — genuine 3D scan/model work, out of scope for a web build. The Experience page uses a stylized 2D floor plan with cinematic camera transitions that reads the same on mobile.
- Backend/auth/ordering — say the word and I'll enable Lovable Cloud for reservations, rewards persistence, and the AI concierge.

## Technical notes

- TanStack Start file-based routes under `src/routes/` (`menu.tsx`, `experience.tsx`, `gallery.tsx`, `reserve.tsx`, `contact.tsx`); each gets unique `head()` metadata
- Tailwind v4 tokens in `src/styles.css` (`@theme`, oklch), fonts via `<link>` not `@import`
- All colors as semantic tokens — no hardcoded hex in components
- Mobile-first; 3D scenes degrade to static hero on low-power devices

Reply **"go"** to start phase 1, or tell me to reshuffle which pages land first.
