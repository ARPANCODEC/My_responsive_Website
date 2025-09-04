# Web Assignment — Rubric-Ready Site

This site is built to **validate**, be **responsive**, look **well-styled**, use **images effectively**, and include **4+ enhancements**.

## How it hits the rubric

- **Validation**: Semantic HTML5, labeled inputs, alt text, ARIA where helpful.
  - Validate each page at <https://validator.w3.org/> (warnings from third-party iframes are acceptable and documented).
- **Responsive**:
  - Mobile (≤600px): single-column, stacked nav, gallery 1-col.
  - Tablet (600–900px): nav stays clean, gallery 2-col.
  - Desktop (≥900px): gallery 3-col.
  - **Third layout** (≥1200px): gallery switches to a **table view**.
- **Well-styled**:
  - Modern spacing, cards, focus styles, color variables, hover transitions, box-shadows.
- **Images**:
  - Used with `<figure>`/`<figcaption>`, `alt` text, and `loading="lazy"` on non-critical images.

## Enhancements (beyond basics)
1. **Dark Mode** toggle with `localStorage`.
2. **Accessible Carousel** (manual by default; optional user-controlled autoplay).
3. **Sticky Footer** (flex layout).
4. **Third Viewport Layout** (table view on wide screens).
5. **Client-side Form Validation** with ARIA live status + char counter.
6. **Plugin Embed** (Google Map iframe) with a fallback link.

## Files
- `index.html` — hero, carousel, testimonials.
- `gallery.html` — image grid that becomes a table on wide screens.
- `contact.html` — accessible form + map embed.
- `assets/css/styles.css` — all styles including dark mode and responsive layouts.
- `assets/js/main.js` — theme, nav, carousel, testimonials, form validation.

> **Note on validation**: If your validator flags the embedded map iframe, document that it's from a trusted third-party plugin and not fixable by you (allowed per rubric). If you want zero warnings, remove the iframe block in `contact.html`.
