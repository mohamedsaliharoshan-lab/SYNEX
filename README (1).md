# UseItUp: Food Expiry Tracker (Task 2 implementation)

A mobile-first web app that implements the five screens from the Task 1 design.

**Built with:** plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.
It is *not* React Native or Flutter.

## Screens
1. Welcome / onboarding (reminder time, Get Started, Skip)
2. Home: items grouped Use today / Use soon / Fresh, with Fridge / Freezer / Pantry tabs
3. Add item (also used to edit): quick picks, date, storage location, validation
4. Item detail: Mark as used, Extend date, Throw away (confirm + Undo)
5. Settings: reminder toggle and time, warning window, text size, high contrast, clear data

## Task 3: Complete feature path (create and list items)
**Add item → validate → save → list → empty state**
1. Home → **+ Add item** (or tap a quick pick such as "Milk 7d" to auto-fill).
2. Validation: an empty name shows "Please enter a name"; an empty date shows "Please choose an expiry date". Errors are announced to screen readers.
3. Save: the item appears on Home in the right group (Use today / Use soon / Fresh), sorted by soonest expiry, and is kept after a page reload.
4. Empty state: a location with no items shows "Nothing in your pantry yet. Tap Add item to log your first one."
5. Extras on the same path: edit, mark as used, extend date, throw away with Undo.

## Run locally
```
cd useitup
python3 -m http.server 8000
```
Open http://localhost:8000 (on a phone, use your computer's local IP on the same Wi-Fi).
Opening `index.html` directly also works.

## Notes and limits
- Data is saved in the browser's `localStorage` (offline, no account).
- Urgency is shown with an icon, text and color. Dark mode, reduced motion and a high-contrast option are supported.
- The reminder time and toggle are saved, but a plain web page cannot send a daily push notification, so no reminder fires. That would need a native app or a PWA with a push service.
- First launch adds sample items so the screens are not empty. "Clear all data" removes them.
- Smoke-tested in headless Chromium (welcome, add with validation, detail, extend date, throw away with Undo, settings, clear data) with no script errors. Not tested with VoiceOver or TalkBack.

## Push to GitHub
```
git init && git add . && git commit -m "UseItUp: main screens"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
