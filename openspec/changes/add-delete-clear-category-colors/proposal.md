# Change: Add delete controls, clear all, and category colors

## Why
Expense cards can be added and persisted, but users need an easy way to remove individual mistakes or reset the list. Category accents also make the tracker easier to scan and more expressive.

## What Changes
- Add a delete control to every expense card using a trash emoji.
- Animate deleted cards with a smooth fade-out before removing them from the UI and storage.
- Add a small "Clear all" button near the expenses heading.
- Apply category-specific bright accent colors:
  - Food: orange
  - Travel: blue
  - Shopping: pink
  - Other: purple

## Impact
- Updates `app.js` rendering and event handling for deletion and clearing.
- Updates `style.css` for delete controls, fade-out animation, and category color mapping.
- Updates `index.html` to include the clear-all control.
