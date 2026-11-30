# UseItUp: Food Expiry Tracker App Design

*A simple utility app that helps people use their food before it goes bad.*

**Design URL / Mockups:** _Add your Figma link here (set sharing to "Anyone with the link can view")_

## Contents

1. [App Overview](#1-app-overview)
2. [Target User](#2-target-user)
3. [Design Principles](#3-design-principles)
4. [Screens](#4-screens-5)
5. [Navigation Flow](#5-navigation-flow)
6. [Accessibility Checklist](#6-accessibility-checklist)
7. [Suggested Visual Style](#7-suggested-visual-style)
8. [Next Steps](#8-next-steps)

## 1. App Overview

- **App name:** UseItUp
- **Type:** Utility / productivity (mobile, iOS and Android)
- **Problem:** People forget what is in their fridge and pantry, so food expires unnoticed. This wastes money and food.
- **Core promise:** Add an item in under 10 seconds, and get a gentle nudge before it expires.

## 2. Target User

### Primary persona: Priya, 34, shared-household cook

- Works full-time, shops for groceries weekly, cooks for a partner and a toddler.
- Frequently finds expired yogurt, leftovers, or produce at the back of the fridge.
- Uses her phone one-handed, often while unpacking groceries.
- Wants something fast. She will abandon any app that needs account creation or long forms.

### Secondary persona: Mr. Raman, 68, lives alone

- Buys in bulk, has mild vision difficulty, prefers large text and clear buttons.
- Needs high contrast, large tap targets, and simple wording.

### User goals

1. Quickly log what I bought and when it expires.
2. See at a glance what to use first.
3. Get a reminder before something goes bad.

### Pain points addressed

- Typing details is tedious: use quick presets (e.g. Milk = 7 days).
- Notification overload: one daily summary, not one alert per item.
- Complexity: no account, no social features, works offline.

## 3. Design Principles

- **Fast:** every common task takes 3 taps or fewer.
- **Glanceable:** color plus icon plus text label shows urgency (never color alone).
- **Accessible by default:** WCAG 2.2 AA contrast, scalable text, screen reader labels.
- **Calm:** friendly tone, no guilt-inducing language.

## 4. Screens (5)

### Screen 1: Welcome / Onboarding

**Purpose:** Explain the app in one screen and set the daily reminder time.

```
+---------------------------+
|        [ fridge icon ]    |
|                           |
|   Never waste food again  |
|   Track what you have and |
|   use it before it expires|
|                           |
|   Remind me daily at:     |
|   [   8:00 AM   v ]       |
|                           |
|   [   Get Started   ]     |
|   Skip for now            |
+---------------------------+
```

**Key elements:** headline, one-sentence description, time picker, primary button, skip link.
**Accessibility:** time picker uses the native control; button is at least 48 x 48 dp.

### Screen 2: Home (What to Use First)

**Purpose:** Show all items sorted by soonest expiry.

```
+---------------------------+
| UseItUp           [gear]  |
| [Fridge][Freezer][Pantry] |
|---------------------------|
| ! Use today               |
|  Yogurt           Today   |
| ~ Use soon                |
|  Spinach          2 days  |
|  Leftover rice    3 days  |
| OK Fresh                  |
|  Eggs             12 days |
|                           |
|                  [ + Add ]|
+---------------------------+
```

**Key elements:** location tabs, items grouped by urgency (Use today, Use soon, Fresh), floating Add button, settings icon.
**Accessibility:** group headings are announced by screen readers; each row reads "Yogurt, expires today, use first". Urgency is shown with an icon and text, not only color.

### Screen 3: Add Item

**Purpose:** Log a new item quickly.

```
+---------------------------+
| [<]  Add item             |
|---------------------------|
| Name                      |
| [ Milk                  ] |
|                           |
| Quick picks               |
| (Milk 7d)(Eggs 21d)(Bread 5d)|
|                           |
| Expires on                |
| [ 7 Dec 2026        cal ] |
|                           |
| Stored in                 |
| (Fridge) (Freezer) (Pantry)|
|                           |
| [       Save item       ] |
+---------------------------+
```

**Key elements:** name field with suggestions, quick-pick chips that auto-fill the date, date picker, storage location, Save button.
**Accessibility:** visible labels above every field (not placeholders only), clear error text such as "Please enter a name", logical focus order top to bottom.

### Screen 4: Item Detail

**Purpose:** View and act on one item.

```
+---------------------------+
| [<]  Spinach       [edit] |
|---------------------------|
| Expires in 2 days         |
| Thu, 3 Dec 2026           |
| Stored in: Fridge         |
| Added: 28 Nov 2026        |
|                           |
| [  Mark as used  ]        |
| [  Extend date   ]        |
| [  Throw away    ]        |
+---------------------------+
```

**Key elements:** days remaining, dates, storage location, three clear actions.
**Accessibility:** destructive action (Throw away) asks for confirmation and offers Undo; buttons are full width.

### Screen 5: Settings

**Purpose:** Control reminders and display.

```
+---------------------------+
| [<]  Settings             |
|---------------------------|
| Daily reminder    [ON ]   |
| Reminder time     8:00 AM |
| Warn me           2 days  |
|                   before  |
| Text size   [A-] [A] [A+] |
| High contrast     [OFF]   |
| Clear all data            |
+---------------------------+
```

**Key elements:** reminder toggle, time, warning window, text size, high-contrast toggle, data reset.
**Accessibility:** respects system font size and dark mode; toggles have text labels with on/off state.

## 5. Navigation Flow

**Structure:** a single-level stack with Home as the hub. No bottom tab bar is needed because the app has one main purpose.

```
First launch only:
  [1 Welcome] --Get Started / Skip--> [2 Home]

Main loop:
  [2 Home] --tap + Add--------> [3 Add Item] --Save--> [2 Home]
  [2 Home] --tap an item------> [4 Item Detail]
  [4 Item Detail] --Mark as used / Throw away--> [2 Home]
  [4 Item Detail] --Extend date--> date picker --> [4 Item Detail]
  [4 Item Detail] --edit-------> [3 Add Item] (pre-filled) --Save--> [4 Item Detail]
  [2 Home] --tap gear---------> [5 Settings] --Back--> [2 Home]

Entry from notification:
  Daily reminder --tap--> [2 Home] (scrolled to "Use today")
```

| From | Action | To |
|---|---|---|
| Welcome | Get Started or Skip | Home |
| Home | Add button | Add Item |
| Home | Tap item | Item Detail |
| Home | Settings icon | Settings |
| Add Item | Save | Home |
| Item Detail | Mark as used / Throw away | Home |
| Item Detail | Edit | Add Item (pre-filled) |
| Settings | Back | Home |

**Primary task path (add an item):** Home, Add, tap a quick pick, Save. That is 3 taps.

## 6. Accessibility Checklist

- Text contrast of at least 4.5:1 (3:1 for large text and icons).
- Touch targets of at least 48 x 48 dp.
- Supports system text scaling up to 200% without clipped content.
- Full screen reader support (VoiceOver and TalkBack) with meaningful labels.
- Urgency conveyed by icon, text and color together.
- Supports reduced motion, dark mode and high-contrast setting.
- Errors are described in text and announced to assistive tech.

## 7. Suggested Visual Style

- **Colors:** deep green (#1F6F4A) for primary actions, amber (#8A5A00 on light background) for "Use soon", dark red (#A12020) for "Use today", on an off-white background (#FAFAF7).
- **Typography:** system sans-serif, 16 pt minimum body, 24 pt headings.
- **Shape:** rounded cards, 12 dp radius, generous spacing.

## 8. Next Steps

1. Convert the wireframes above into high-fidelity mockups in Figma.
2. Test with 5 users (including at least 1 screen reader user) on the "add an item" task.
3. Iterate on quick-pick presets based on what people log most.
