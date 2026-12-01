# Demo note (about 90 seconds)

**What it is:** UseItUp, a food expiry tracker. Problem: people forget what is in their fridge, so food and money are wasted.

**Walkthrough**
1. **Welcome:** set a reminder time, tap *Get Started* (or *Skip*).
2. **Home:** items are grouped *Use today / Use soon / Fresh*. Urgency uses an icon, text and color. Switch between Fridge, Freezer and Pantry.
3. **Validation:** tap *+ Add item*, then *Save item* with nothing entered. See "Please enter a name".
4. **Create:** tap the *Milk 7d* quick pick, then *Save item*. The item appears in the Home list.
5. **Empty state:** open a location with no items (for example, clear the Pantry) to see the friendly empty message and its Add item button.
6. **Detail:** open an item. Try *Extend date*, then *Throw away* and tap *Undo*.
7. **Settings:** switch text size and high contrast. Dark mode follows the device setting.

**Tech and limits:** plain HTML, CSS and JavaScript, data in `localStorage`. Daily reminders are saved but do not fire, because a web page cannot send background notifications.
