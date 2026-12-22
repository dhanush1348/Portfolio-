# Portfolio Implementation Plan

> **For agentic workers:** executed natively in this session (superpowers:executing-plans).

**Goal:** Build the portfolio in the spec.
**Architecture:** One-page React app. All text in `src/content/portfolio.js`; QA demo logic in pure `src/qa/mock.js`; WebGL in lazy `src/scenes/`.
**Tech Stack:** React, Vite, three + @react-three/fiber, GSAP, Framer Motion, Lenis, Tailwind, Vitest, Playwright.
**Spec:** docs/superpowers/specs/2026-12-22-portfolio-design.md

## Global Constraints
See spec "Constraints" and "Done when". Simulated label always visible; no phone; no invented facts.

## Review Focus
1. Art fails to load: stand-in art renders, no blank hero.
2. No WebGL: static hero and flat skill selector.
3. Reduced motion: no loader animation, parallax, particles, smooth scroll.
4. 360px width: no horizontal page scroll.
5. Storage blocked: page still renders.

## Tasks
- [ ] 1. Scaffold + content file. Test: content has no phone number or unsupported metrics.
- [ ] 2. `runRequest(req, build)`, `testCases`, `runSuite(build)`. Test: build "1.0" fails only TC-04; "1.1" passes all.
- [ ] 3. Scenes and sections.
- [ ] 4. Verify: build, unit tests, browser checks for Review Focus 1-5, screenshots, accessibility and design critique pass.
