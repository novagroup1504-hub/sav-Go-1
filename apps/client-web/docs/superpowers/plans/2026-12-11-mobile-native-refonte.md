# SAV GO — Refonte Mobile Native

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform SAV GO from a web-looking app into a native mobile experience with splash screen, enhanced bottom navigation, draggable bottom sheet, page transitions, and skeleton loading — keeping all existing business logic and designs intact.

**Architecture:** Pure CSS/React approach with zero new dependencies. All mobile-native patterns (splash screen, bottom sheet, transitions, skeletons) are built as reusable React components using CSS transforms, touch events, and Tailwind utilities. The existing page structure (Next.js App Router) stays unchanged — we layer mobile chrome on top.

**Tech Stack:** Next.js 14 App Router, React 18, Tailwind CSS, Lucide React, CSS animations/transitions, Touch Events API

**Spec:** Conversation-defined. User approved QuickServe-inspired mobile native transformation.

## Global Constraints

- Color palette: gold `#C8A04A`, bg `#0A0A0A`, surface `#141414` — no changes
- Logo: lion `public/images/logo.png` with `mix-blend-mode: screen` — no changes
- Motorcycle card design (suivi Vue 1): DO NOT MODIFY
- No new npm dependencies — everything built with existing stack
- Port 3001, working dir: `apps/client-web`
- All existing business logic, mock auth, routes preserved
- Safe-area-inset support for iOS notch/home indicator
- Touch-optimized: 44px minimum tap targets, no hover-only states

## Review Focus

1. **Touch scroll conflicts** — BottomSheet drag vs page scroll vs map gesture: a user swiping up on the sheet while the map is behind it must move the sheet, not pan the map. Test with real touch events.
2. **iOS Safari viewport** — `100dvh` vs `100vh` behaves differently on iOS Safari with the URL bar; splash screen and full-screen map must fill the actual viewport.
3. **Bottom nav z-index stacking** — Glass backdrop-blur on the nav must not create rendering artifacts over Google Maps tiles or the splash screen animation.
4. **Splash screen race condition** — If the page loads from cache (SW or bfcache), the splash must not replay. Guard with sessionStorage.
5. **Bottom sheet overscroll** — Pulling the sheet past its max position must rubber-band, not break layout or scroll the body behind it.

---

### Task 1: Splash Screen Component

**Files:**
- Create: `src/components/SplashScreen.tsx`
- Modify: `src/app/layout.tsx:29-68`
- Modify: `src/app/globals.css:1-74` (append animations)

**Interfaces:**
- Consumes: nothing (standalone wrapper)
- Produces: `<SplashScreen>` component wrapping `{children}` in layout. Renders a full-screen overlay with animated lion logo that fades out after 2s on first visit. Uses `sessionStorage` key `savgo_splash_shown` to skip on subsequent navigations within the session.

- [ ] **Step 1: Create `src/components/SplashScreen.tsx`**

```tsx
'use client';
interface SplashScreenProps { children: React.ReactNode }
export function SplashScreen({ children }: SplashScreenProps)
```

Component logic:
- State: `showSplash` initialized from `typeof window !== 'undefined' && !sessionStorage.getItem('savgo_splash_shown')`
- On mount: if showing, set a 2000ms timer, then animate out (300ms fade), then set `sessionStorage.savgo_splash_shown = '1'` and hide
- Render: when `showSplash`, render a fixed full-screen overlay (z-[9999], bg-sav-bg) with:
  - Centered lion logo (`/images/logo.png`, 120x120, mix-blend-mode: screen)
  - Logo scales from 0.6→1 with spring ease (CSS `@keyframes splash-logo`)
  - "SAV GO" text below in sav-gold, fades in with 400ms delay
  - "Livraison Express · Duékoué" tagline in sav-text-muted, fades in with 600ms delay
  - Exit animation: entire overlay opacity 1→0 over 300ms
- Always render `{children}` underneath (not conditionally)

- [ ] **Step 2: Add splash keyframe animations to `src/app/globals.css`**

Append after existing content:

```css
@keyframes splash-logo { from { opacity:0; transform:scale(0.6) } to { opacity:1; transform:scale(1) } }
@keyframes splash-fade-in { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }
@keyframes splash-exit { from { opacity:1 } to { opacity:0 } }
```

- [ ] **Step 3: Wrap children in layout with SplashScreen**

In `src/app/layout.tsx`, import `SplashScreen` and wrap `{children}`:

```tsx
<body>
  <SplashScreen>{children}</SplashScreen>
  <script .../>
</body>
```

- [ ] **Step 4: Verify splash screen**

Run dev server, open http://localhost:3001 in a fresh incognito tab.
Expected: lion logo animates in, "SAV GO" fades in, then overlay fades out revealing the page. Refresh same tab: splash does not replay.

- [ ] **Step 5: Commit**

```bash
git add src/components/SplashScreen.tsx src/app/layout.tsx src/app/globals.css
git commit -m "feat: add animated splash screen with lion logo"
```

---

### Task 2: Enhanced Bottom Navigation

**Files:**
- Modify: `src/components/BottomNavClient.tsx:1-43`
- Modify: `src/components/BottomNavLivreur.tsx:1-43`
- Modify: `src/app/globals.css` (append nav styles)

**Interfaces:**
- Consumes: `usePathname()` from Next.js, Lucide icons
- Produces: Enhanced `<BottomNavClient>` and `<BottomNavLivreur>` with glass morphism background, animated gold pill indicator above active icon, scale bounce on tap, and filled vs outline icon states.

- [ ] **Step 1: Rewrite `src/components/BottomNavClient.tsx`**

Enhancements over current version:
- Background: `bg-sav-surface/80 backdrop-blur-xl` (glass effect) instead of solid `bg-sav-surface`
- Border: `border-t border-white/[0.06]` (subtle glass edge)
- Active tab: gold pill indicator (w-1 h-1 rounded-full bg-sav-gold) absolutely positioned above the icon, with scale animation on route change
- Active icon: `strokeWidth={2.5}` + slight scale(1.1) transform
- Inactive icon: `strokeWidth={1.6}` + `text-[#4a4a4a]` (dimmer than current muted)
- Tap feedback: `active:scale-90` on each tab with `transition-transform duration-150`
- Label: active = `text-sav-gold font-semibold text-[10px]`, inactive = `text-[#4a4a4a] text-[10px]`
- Use `<Link>` from next/link instead of `<a>` for client-side navigation

- [ ] **Step 2: Apply same enhancements to `src/components/BottomNavLivreur.tsx`**

Same glass + pill + animation pattern. Different TABS array (already has correct routes).

- [ ] **Step 3: Add bottom nav animation keyframes to globals.css**

```css
@keyframes nav-pill-in { from { transform: scale(0); opacity: 0 } to { transform: scale(1); opacity: 1 } }
```

- [ ] **Step 4: Verify bottom nav**

Navigate between tabs on both client and livreur sections.
Expected: glass background visible over page content when scrolling, gold pill appears on active tab with animation, icons scale on tap, smooth transitions between active/inactive states.

- [ ] **Step 5: Commit**

```bash
git add src/components/BottomNavClient.tsx src/components/BottomNavLivreur.tsx src/app/globals.css
git commit -m "feat: enhanced bottom nav with glass morphism and pill indicator"
```

---

### Task 3: Draggable Bottom Sheet Component

**Files:**
- Create: `src/components/BottomSheet.tsx`
- Modify: `src/app/globals.css` (append bottom-sheet styles)

**Interfaces:**
- Consumes: React children, config props
- Produces: `<BottomSheet>` component with this signature:

```tsx
interface BottomSheetProps {
  children: React.ReactNode;
  snapPoints?: number[];     // percentages of viewport height, default [25, 60, 90]
  initialSnap?: number;      // index into snapPoints, default 0
  onSnapChange?: (index: number) => void;
  headerContent?: React.ReactNode;  // sticky header above scrollable content
}
export function BottomSheet(props: BottomSheetProps): JSX.Element
```

- [ ] **Step 1: Create `src/components/BottomSheet.tsx`**

Implementation approach:
- Uses `useRef` for touch tracking (startY, currentY, sheetHeight)
- `useState` for current snap index
- CSS `transform: translateY()` for positioning (GPU-accelerated)
- Touch handlers on a drag handle div at top of sheet:
  - `onTouchStart`: record startY, current translateY
  - `onTouchMove`: calculate delta, apply translateY with rubber-band resistance past bounds
  - `onTouchEnd`: calculate velocity, snap to nearest snapPoint (or next one if velocity > threshold)
- Sheet structure:
  - Fixed container: `position: fixed; bottom: 0; left: 0; right: 0; z-index: 40`
  - Sheet body: `bg-sav-surface rounded-t-3xl border-t border-white/[0.06]`
  - Drag handle: 40px tall area with centered capsule (w-10 h-1 rounded-full bg-sav-text-muted/30)
  - `headerContent` renders below handle, above scroll area, sticky
  - Children in scrollable area with `overflow-y: auto` (enabled only when sheet is at max snap)
- Transition: `transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)` (iOS spring feel) — applied only when not actively dragging
- Snap logic: convert snapPoint percentages to pixel values using `window.innerHeight`

- [ ] **Step 2: Add bottom sheet CSS to globals.css**

```css
@keyframes sheet-up { from { transform: translateY(100%) } to { transform: translateY(0) } }
.bottom-sheet-shadow { box-shadow: 0 -8px 32px rgba(0,0,0,0.4) }
```

- [ ] **Step 3: Create a test page to verify the bottom sheet**

Temporarily add a test route or use browser console to verify:
- Sheet appears at initial snap point
- Dragging handle moves the sheet smoothly
- Releasing snaps to nearest point
- Fast swipe up/down jumps to next/previous snap
- Content inside scrolls when sheet is at max snap
- Pull down past minimum snap does not break layout

- [ ] **Step 4: Commit**

```bash
git add src/components/BottomSheet.tsx src/app/globals.css
git commit -m "feat: add draggable bottom sheet component with snap points"
```

---

### Task 4: Skeleton Loading Components

**Files:**
- Create: `src/components/Skeleton.tsx`

**Interfaces:**
- Consumes: nothing
- Produces: Skeleton primitives for reuse across pages:

```tsx
export function SkeletonBox({ className }: { className?: string }): JSX.Element
export function SkeletonText({ lines?: number; className?: string }): JSX.Element
export function SkeletonCircle({ size?: number; className?: string }): JSX.Element
export function SkeletonCard({ className }: { className?: string }): JSX.Element
export function ClientHomeSkeleton(): JSX.Element
```

- [ ] **Step 1: Create `src/components/Skeleton.tsx`**

Implementation:
- `SkeletonBox`: div with `bg-sav-surface-2 rounded-xl animate-pulse` + passed className for sizing
- `SkeletonText`: renders `lines` (default 3) div bars with varying widths (100%, 85%, 60%) and `bg-sav-surface-2 h-3 rounded animate-pulse`
- `SkeletonCircle`: rounded-full div with `bg-sav-surface-2 animate-pulse`, size in px
- `SkeletonCard`: composite — full-width rounded-2xl card matching app card style with inner skeleton elements
- `ClientHomeSkeleton`: matches the client home page layout — header area skeleton, CTA card skeleton, 3 shortcut grid skeletons, 3 order list item skeletons. This is a full-page skeleton.

- [ ] **Step 2: Integrate skeleton into client home page**

In `src/app/client/page.tsx`, instead of returning `null` while `!user`, return `<ClientHomeSkeleton />`. This gives an instant visual response while auth check runs.

- [ ] **Step 3: Verify skeleton loading**

Open client home page. On first load (before auth resolves), the skeleton layout should flash briefly showing the page structure in gray pulse animation, then resolve to real content.

- [ ] **Step 4: Commit**

```bash
git add src/components/Skeleton.tsx src/app/client/page.tsx
git commit -m "feat: add skeleton loading components and client home skeleton"
```

---

### Task 5: Page Transitions

**Files:**
- Create: `src/components/PageTransition.tsx`
- Modify: `src/app/globals.css` (append transition keyframes)

**Interfaces:**
- Consumes: React children, `usePathname()` from Next.js
- Produces: `<PageTransition>` wrapper component:

```tsx
export function PageTransition({ children }: { children: React.ReactNode }): JSX.Element
```

- [ ] **Step 1: Create `src/components/PageTransition.tsx`**

Implementation:
- Uses `usePathname()` to detect route changes
- On mount/route change, applies a subtle enter animation to children wrapper
- Animation: `opacity: 0 → 1` + `translateY(12px) → 0` over 250ms with ease-out
- Uses a `key` based on pathname to trigger re-mount animation
- Wrapper div: `min-h-dvh` to maintain layout

- [ ] **Step 2: Add page transition keyframes to globals.css**

```css
@keyframes page-enter { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: translateY(0) } }
.page-transition-enter { animation: page-enter 0.25s ease-out both }
```

- [ ] **Step 3: Apply PageTransition to client and livreur layouts**

Wrap the main content area in relevant layout files or individual pages where the bottom nav is present. The PageTransition goes inside the layout, wrapping `{children}`, but outside the bottom nav.

- [ ] **Step 4: Verify transitions**

Navigate between client tabs (Accueil → Commandes → Profil).
Expected: each page fades in with a slight upward slide, smooth and fast (not sluggish).

- [ ] **Step 5: Commit**

```bash
git add src/components/PageTransition.tsx src/app/globals.css
git commit -m "feat: add subtle page enter transitions"
```

---

### Task 6: Full-Screen Map Suivi with Bottom Sheet

**Files:**
- Modify: `src/app/client/suivi/[id]/page.tsx:205-312` (Vue 2 only)
- Modify: `src/components/TrackingMap.tsx:178-213` (support fullscreen mode)

**Interfaces:**
- Consumes: `<BottomSheet>` from Task 3, `<TrackingMap>` (modified), existing mock data
- Produces: Redesigned Vue 2 of suivi page — Google Maps fills the entire screen behind a draggable bottom sheet containing the delivery info.

**IMPORTANT: Vue 1 (motorcycle card, lines 43-203) is NOT modified.**

- [ ] **Step 1: Add fullscreen prop to TrackingMap**

In `src/components/TrackingMap.tsx`, add optional prop `fullScreen?: boolean`.

When `fullScreen` is true:
- Container: `position: fixed; inset: 0; z-index: 0` (fills entire viewport)
- Remove `borderRadius` and fixed height
- Remove the ETA badge and legend overlays (those move to the BottomSheet)
- Map options: `gestureHandling: 'greedy'` (full touch control)

When false (default): keep current behavior unchanged.

- [ ] **Step 2: Rewrite Vue 2 of suivi page**

Replace everything in the `showMap === true` return (lines 206-311) with:

Structure:
```
<main className="fixed inset-0 bg-sav-bg">
  {/* Full-screen map behind everything */}
  <TrackingMap fullScreen pickup={...} delivery={...} courierName={...} />

  {/* Back button floating top-left */}
  <button onClick={() => setShowMap(false)} className="fixed top-12 left-4 z-30 ...">
    <ChevronLeft /> Retour
  </button>

  {/* Live badge floating top-right */}
  <div className="fixed top-12 right-4 z-30 ...">
    EN DIRECT
  </div>

  {/* Bottom Sheet with delivery info */}
  <BottomSheet snapPoints={[28, 60, 90]} initialSnap={0}
    headerContent={/* courier card with name, vehicle, phone, ETA */}>

    {/* Progression steps */}
    {/* Itineraire (pickup → delivery) */}
    {/* Price */}
  </BottomSheet>
</main>
```

The BottomSheet header (always visible) shows:
- Courier avatar initial + name + vehicle
- Phone call button
- ETA badge ("~8 min")

The BottomSheet scrollable content shows:
- Progression stepper (same STATUS_STEPS as current)
- Itinerary (pickup → delivery addresses)
- Price

- [ ] **Step 3: Verify full-screen map suivi**

From the suivi Vue 1, tap "Suivre en direct sur la carte".
Expected:
- Google Maps fills entire screen
- Route renders with gold polyline
- Animated courier marker moves along route
- Bottom sheet sits at ~28% with courier info visible
- Dragging sheet up reveals progression + itinerary
- "Retour" button top-left returns to Vue 1
- Map gestures (pan, zoom, pinch) work when not touching the sheet

- [ ] **Step 4: Commit**

```bash
git add src/app/client/suivi/[id]/page.tsx src/components/TrackingMap.tsx
git commit -m "feat: full-screen map tracking with draggable bottom sheet"
```

---

### Task 7: Polish and Integration Pass

**Files:**
- Modify: `src/app/client/page.tsx` (add pull-to-refresh hint, haptic-style feedback)
- Modify: `src/app/globals.css` (utility classes)
- Verify: all pages render correctly with new components

**Interfaces:**
- Consumes: all components from Tasks 1-6
- Produces: final polished state with consistent mobile feel across all client pages

- [ ] **Step 1: Add mobile utility classes to globals.css**

```css
.safe-top { padding-top: env(safe-area-inset-top) }
.safe-bottom { padding-bottom: env(safe-area-inset-bottom) }
.touch-bounce { @apply active:scale-[0.97] transition-transform duration-100 }
```

- [ ] **Step 2: Ensure all client pages have proper safe area padding**

Review each page under `/client/*` — the top padding should account for safe-area-inset-top on devices with notch. Bottom padding is handled by bottom nav spacer.

- [ ] **Step 3: Verify complete client flow**

Full flow test:
1. Open app → splash screen plays → home page with skeleton → resolves to dashboard
2. Bottom nav: glass effect, pill indicator, tap animations all working
3. Tap "Nouvelle livraison" → commander page → place order
4. Suivi Vue 1 → motorcycle card design (unchanged)
5. Tap "Suivre en direct" → full screen map + bottom sheet
6. Drag sheet up → see progression, itinerary, price
7. Drag sheet down → back to minimal courier view
8. Tap "Retour" → back to Vue 1
9. Navigate between all tabs → page transitions smooth

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: mobile native polish pass — safe areas, utilities, integration"
```
