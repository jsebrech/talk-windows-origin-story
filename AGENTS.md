# AGENTS.md — Breaking Windows slide deck

Working conventions for anyone (human or agent) editing this repository.

## Project

GitHub Pages slide deck for the talk **"Breaking Windows — The 50 year story from Altair to Azure"**. Raw HTML/CSS/JS (no framework), responsive, navigable by keyboard, mouse and touch, Metro-inspired clean design on a white background. The deck lives in `index.html`, `css/style.css`, `js/presentation.js` and is built from the On slide lines in `outline.md`; slides 1–13 (through chapter 4) are implemented, the remaining slides are pending.

## Content workflow

- **`outline.md` is the single source of truth for slide content.** Every slide has a Goal, Facts (each with a source link), a Photo, and optionally Notes. Keep slide numbering sequential when adding/removing slides, and update cross-references and the open-questions list.
- **On slide descriptions:** every slide in `outline.md` carries an **On slide** line specifying exactly what the audience sees — layout, verbatim text and image. Build the deck from that line; Goal/Facts/Notes are speaker material, not slide text.
- **Clean slides:** the deck itself stays minimal — title slides carry little text, and photo slides are just the photo, centered, with at most a small caption centered directly below the image (so photo, caption and nav are all centered). **A caption only appears when it describes the photo itself** — who/what is shown, with the photo's own date — never a story-topic caption. All talking points, facts and speaker notes live in `outline.md`, not on the slides.
- **Sources:** every fact carries a source link. Re-verify before the talk.
- **MHz thread:** clock speeds are noted at each step where relevant — together they trace how hardware determined software, from the 8080's 2 MHz to multi-GHz multi-core.
- **Prices:** every price carries a current-euro equivalent — historical USD adjusted for US CPI inflation to 2026, converted at ≈1.07 USD/EUR, rounded. Calculators: officialdata.org, in2013dollars.com.
- **Photos:** prefer open licenses, but if only an image without a clear license is available, use it anyway. **Never use watermarked images.** Check the license on each file page before publishing. Photos are downloaded into `images/` and committed to the repo; `outline.md` keeps the source links for provenance and licensing, and each On slide line names the local file.

## Deck technical notes

- Navigation: keyboard (arrows, space, PageUp/Down, Home/End), mouse (click left/right thirds + nav buttons), touch swipe; URL hash fragment per slide (bookmarkable, browser back/forward works); progress bar.
- The fullscreen button hides itself where the Fullscreen API is unavailable (iOS Safari) and in standalone PWA mode. `manifest.json` + `apple-mobile-web-app-capable` enable Add to Home Screen standalone mode on iOS.
- iOS Safari fixes already applied — preserve them: visibility transition uses the `visibility 0s linear 0.35s` delay pattern (plain `visibility 0.35s` leaves slides blank on iOS); `-webkit-tap-highlight-color: transparent`; `touch-action: manipulation`; `pointer-events: none` on button SVGs; `stopPropagation` on nav buttons; an `isSwiping` flag suppresses click-after-swipe; FS icons are toggled via JS (not only CSS) to survive stale caches.
- Asset URLs use `?v=` cache busting — bump the version when changing CSS/JS.
- When swapping an image, use a **new filename** (or version the URL): replacing file content under the same name leaves the HTML src unchanged and browsers/Pages keep serving the cached old image.
