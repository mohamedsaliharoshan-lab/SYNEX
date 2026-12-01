# UseItUp: Food Expiry Tracker

A mobile-first web app that helps people use their food before it goes bad. Add an item in about 3 taps and see what to use first.

**Built with:** plain HTML, CSS and JavaScript. No framework, no build step, no dependencies. It is *not* React Native or Flutter.

## Screenshots

| Welcome | Home | Add item (validation) | Item detail |
|---|---|---|---|
| ![Welcome](screenshots/1-welcome.png) | ![Home](screenshots/2-home.png) | ![Add validation](screenshots/3-add-validation.png) | ![Detail](screenshots/4-item-detail.png) |

| Empty state | Settings | Dark mode |
|---|---|---|
| ![Empty](screenshots/5-empty-state.png) | ![Settings](screenshots/6-settings.png) | ![Dark](screenshots/7-home-dark.png) |

## Features
- **Five screens:** Welcome, Home, Add/Edit item, Item detail, Settings.
- **Complete feature path (create and list):** Add item, validate, save, list, empty state.
  - Validation: an empty name shows "Please enter a name"; an empty date shows "Please choose an expiry date". Errors are announced to screen readers.
  - Home groups items as Use today / Use soon / Fresh, sorted by soonest expiry, with Fridge / Freezer / Pantry tabs.
  - Empty state: "Nothing in your pantry yet. Tap Add item to log your first one." with an Add item button.
- **Quick picks** (Milk 7d, Eggs 21d, Bread 5d, ...) fill the name and date in one tap.
- **Item actions:** edit, mark as used, extend date, throw away (confirmation plus Undo).
- **Settings:** reminder toggle and time, warning window, text size, high contrast, clear all data.
- **Accessibility:** urgency shown with icon, text and color; 48px touch targets; labelled fields; dark mode; reduced-motion support.
- **Offline:** data is saved in the browser's `localStorage`. No account needed.

## Setup
You need only a browser. Pick one option.

**Option A: open the file.** Double-click `index.html`.

**Option B: local server** (needed to try it on a phone). Install Python 3, then in this folder run:
```
python3 -m http.server 8000      # on Windows: python -m http.server 8000
```
Open http://localhost:8000. For a phone on the same Wi-Fi, open `http://<your-computer-IP>:8000`.

**Option C: GitHub Pages.** In the repo, go to Settings, then Pages, choose the `main` branch and root folder, and save. The app is then served at `https://<username>.github.io/<repo>/`.

## Project structure
```
index.html    page shell
styles.css    styles (light, dark, high contrast)
app.js        screens, routing, storage, validation
screenshots/  images used above
DEMO.md       short demo note
```

## Notes and limits
- The reminder time and toggle are saved, but a plain web page cannot send a daily push notification, so no reminder fires. That would need a native app or a PWA with a push service.
- Data stays in one browser. It does not sync between devices.
- The first launch adds sample items so the screens are not empty. "Clear all data" removes them.
- Smoke-tested in headless Chromium (all five screens, validation, empty state, undo, settings) with no script errors. Not tested with VoiceOver or TalkBack, and not tested on a physical phone.
