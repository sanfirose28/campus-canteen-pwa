# Campus Canteen – Progressive Web Application

A mobile-friendly campus food ordering demo built with HTML, CSS and JavaScript.

## Features
- Responsive menu with category filters and search
- Add/remove cart items and automatic total calculation
- Demo order confirmation and local order storage
- Installable PWA manifest
- Service worker caching for offline app-shell access
- Cart saved in browser localStorage

## Run locally
A PWA service worker requires HTTPS or localhost. From this folder run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy with GitHub Pages
1. Create a public GitHub repository named `campus-canteen-pwa`.
2. Upload all files and folders from this project (keep the folder structure).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select **main** and **/(root)**, then Save.
6. Wait for GitHub Pages to publish. Your URL will look like:
   `https://YOUR-USERNAME.github.io/campus-canteen-pwa/`

## Install on a phone
- Open the published HTTPS URL in Chrome on Android.
- Use **Install app** if shown, or browser menu → **Install app / Add to Home screen**.
- On iPhone, open the URL in Safari → Share → **Add to Home Screen**.

## Technology justification
- **HTML5:** semantic structure and browser support.
- **CSS3:** responsive layouts for phone, tablet and desktop.
- **JavaScript:** menu filtering, cart logic and install prompt.
- **Web App Manifest:** app name, icon, theme and standalone display.
- **Service Worker:** caches the app shell to support offline reopening.
- **localStorage:** stores cart and demo order history on the same device without a backend.

## Project limitation
This is a front-end academic demo. Orders are stored locally on the user's device; real multi-user ordering, payments and canteen staff dashboards require a backend and database.
