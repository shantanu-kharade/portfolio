---
name: web-interface-guidelines
description: >-
  Vercel's Web Interface Guidelines — a checklist of implementation-quality
  standards for keyboard accessibility, focus management, animations, layout,
  content, and interaction design on the web. Reference when building or
  reviewing UI components.
---

# Vercel Web Interface Guidelines

> Source: [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)

A living, non-exhaustive checklist of decisions that make web interfaces succeed.
Use these as quality standards — not as a requirement to copy Vercel's visual identity.

---

## Interactions

- Keyboard works everywhere. All flows follow WAI-ARIA Authoring Patterns.
- Clear, visible focus rings using `:focus-visible`. Sticky elements never cover the focused element.
- Match visual and hit targets. Minimum 24px (desktop) / 44px (mobile).
- Mobile input font size ≥ 16px to prevent iOS Safari auto-zoom.
- Never disable browser zoom.
- Never block paste in inputs.
- Loading buttons show a loading indicator and keep the original label.
- Minimum loading-state duration: ~150–300ms delay, ~300–500ms minimum visible time.
- URL as state: persist filter, tab, pagination state in the URL.
- Optimistic updates: update UI immediately, reconcile on server response.
- Confirm destructive actions with confirmation or provide Undo.
- Set `touch-action: manipulation` to prevent double-tap zoom on controls.
- Links use `<a>` tags for proper browser behavior (Cmd+Click, middle-click, etc.).
- Announce async updates with `aria-live`.

## Animations

- Honor `prefers-reduced-motion`.
- Prefer CSS over JS for animations. Preference: CSS > Web Animations API > JS libraries.
- Use GPU-accelerated properties (`transform`, `opacity`).
- Only animate when it clarifies cause/effect or adds deliberate delight.
- Animations are interruptible by user input.
- Never use `transition: all`. List properties explicitly.

## Layout

- Optical alignment: adjust ±1px when perception beats geometry.
- Every element aligns intentionally — to a grid, baseline, edge, or optical center.
- Verify on mobile, laptop, and ultra-wide viewports.
- No excessive scrollbars. Fix overflow issues.
- Prefer flex/grid/intrinsic layout over measuring in JS.

## Content

- Inline help first. Tooltips as last resort.
- Stable skeletons that mirror final content.
- Accurate page `<title>` reflecting current context.
- No dead ends — every screen offers a next step.
- All states designed: empty, sparse, dense, error.
- Use `font-variant-numeric: tabular-nums` for numbers in comparisons.
- Don't rely on color alone for status cues.

---

## How to use this skill

Reference these guidelines when:
- Building new UI components or pages
- Reviewing existing implementations for quality
- Making decisions about interaction patterns, accessibility, or layout
- Evaluating whether animations are purposeful and well-implemented
