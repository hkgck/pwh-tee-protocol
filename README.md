# PWH Complete & Focused TEE Protocol Guide

A mobile-first, self-contained HTML5 web app guiding intraoperative transoesophageal echocardiography (TEE) examinations according to the **Prince of Wales Hospital (PWH)** Complete and Focused TEE Protocols.

- **Live Web App (GitHub Pages):** https://hkgck.github.io/pwh-tee-protocol/
- **Attribution:** Adopted from Herzzentrum Leipzig by Prof. Joerg Ender · PWH Department of Anaesthesia, Pain and Perioperative Medicine

## Protocols Included
1. **Complete TEE Protocol** (`21` core views — `16` 2D + `5` 3D — plus optional clinical-indication add-ons)
2. **Focused TEE Protocol** (`13` views — `11` 2D + `2` 3D — rapid targeted exam)

## Features
- **Protocol Chooser on Open:** Select **Complete TEE** or **Focused TEE** immediately on launch; each protocol tracks its own progress independently in `localStorage`.
- **Persistent Mode Indicator:** Color-coded **`COMPLETE TEE`** (sky-blue) and **`FOCUSED TEE`** (amber) badges remain visible in the top bar, every step card header, and the All Views overview throughout the procedure.
- **Step-by-Step Guidance:** Displays embedded reference diagrams/3D echo renders, **Focus & Frequency** optimisation (or 3D mode / volume rate / Nyquist guidance), and **Measurements & Acquisition**.
- **One-Tap & Swipe Navigation:** Tap the right side (or swipe left / `Next`) to advance; tap the left edge (or swipe right / `Prev`) to go back. Tap `⤢` to zoom reference images without advancing.
- **Done Tracking & Auto-Advance:** Tapping **Mark Done** highlights the view emerald green, saves progress locally, and automatically advances to the next view. Unticking stays on the current view.
- **All Views Overview & Filters:** View every step with thumbnails, filter by `All` / `To Do` / `Done`, jump directly to any view, or start a `New Case (Reset)`.
- **OR Dark & Light Modes:** Defaults to low-glare OR Dark Mode (2D grayscale diagrams inverted to echo-white on black; full-color 3D echo renders remain un-inverted).

## Using on Your Phone
Open https://hkgck.github.io/pwh-tee-protocol/ in Chrome or Safari:
- **Android (Chrome):** Tap **`⋮`** → **Add to Home screen** → **Install** / **Add**
- **iPhone (Safari / Chrome):** Tap **Share** (`□↑`) → **Add to Home Screen** → **Add**

No patient data is collected or transmitted — all view checkmarks remain strictly on each user's own device.

## Repository Contents
- `index.html` — Self-contained HTML5 web app (all `32` PNG echo/diagram images and the PWH logo embedded inline)
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png` — Home Screen web app metadata and icons
- `src/` — Editable source files (`template.html`, `styles.css`, `app.js`)
