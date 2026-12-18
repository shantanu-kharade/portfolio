# Portfolio — Agent Instructions

## Project overview

Static HTML/CSS portfolio website for Shantanu Kharade, built with Bootstrap 5.3.8,
Bootstrap Icons 1.8.1, Google Fonts (Poppins), and vanilla JavaScript. No build
step — the site is served as static HTML files.

**Pages:** `index.html` (Home), `pages/resume.html`, `pages/projects.html`, `pages/contact.html`.

## Rules for all future work

### Before making changes

- Inspect existing code before editing. Understand the current structure and patterns.
- Preserve the existing HTML and Bootstrap architecture unless a migration is
  demonstrably beneficial and explicitly approved.
- Do not migrate to React, Next.js, or another framework.
- Do not remove Bootstrap or existing functionality.

### Design principles

- Use Apple's Human Interface Guidelines as a source of **general design principles**
  (clarity, hierarchy, consistency, simplicity, craftsmanship) — never as a mandatory
  visual template. Do not reproduce Apple's aesthetic.
- Follow the Vercel Web Interface Guidelines for implementation quality:
  keyboard accessibility, focus management, animations, layout, content standards.
  Reference the installed skill at `.agents/skills/web-interface-guidelines/`.
- Follow WCAG 2.2 Level AA principles: sufficient contrast, keyboard accessibility,
  semantic HTML, heading structure, accessible names, alt text, form labels,
  reduced-motion support, responsive zoom.
- This portfolio must develop its **own distinctive visual identity**. Do not copy
  Apple, Vercel, or any other brand's layouts, colors, typography, or components.
- Avoid generic AI-generated layouts, gratuitous gradients, excessive glass effects,
  unnecessary animations, and decorative elements without clear purpose.

### Engineering standards

- Mobile-first responsive design.
- Consistent design tokens for spacing, colors, typography, and reusable values.
- Semantic HTML with proper heading hierarchy (single `<h1>` per page).
- Performance-conscious images, fonts, scripts, and animations.
- Search-engine-friendly markup and metadata.
- Maintainable code with minimal unnecessary dependencies.
- Progressive enhancement and graceful handling of unsupported features.
- Do not introduce complexity merely to use a fashionable technology.

### Testing

- Use Playwright to verify functionality and inspect browser screenshots.
- Run `npm test` to execute smoke tests before reporting completion.
- Fix identified defects before reporting completion.
- Report test results accurately. Distinguish verified results from untested assumptions.
- Automated tests do not prove full visual quality or accessibility compliance.
  Use them alongside manual review.

### Safety

- Do not delete assets or overwrite configuration files without inspecting contents.
- Do not install unnecessary or duplicate dependencies.
- Ask for approval before destructive changes, paid services, or actions that could
  expose private project data.

## Installed skills and references

| Skill | Path | Purpose |
|---|---|---|
| Apple Design (HIG) | `.agents/skills/apple-design/` | Design principles and review checklists from Apple HIG |
| Web Interface Guidelines | `.agents/skills/web-interface-guidelines/` | Vercel's implementation quality standards |

## Commands

| Task | Command |
|---|---|
| Run tests | `npm test` |
| Run tests with UI | `npx playwright test --ui` |
| View test report | `npx playwright show-report` |
| Serve locally | `npx serve . -l 8080` |
