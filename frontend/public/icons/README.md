# Icon placeholders

Drop 24x24 SVG icons here with these exact file names. Until a file exists, the `Icon`
component (`src/components/Icon.tsx`) simply renders an empty box of the same size, so
nothing looks broken.

| File | Used for |
|---|---|
| `menu.svg` | Home screen header, opens the profile sheet |
| `help.svg` | Poker lobby header, opens the help sheet |
| `chevron-right.svg` | Trailing arrow on list rows (home menu items, room list) |
| `back.svg` | Poker lobby header, returns to Home |
| `exit.svg` | Room header, leave the room |
| `vote-cross.svg` | Participant hasn't voted yet |
| `vote-check.svg` | Participant voted, round not revealed yet |
| `window.svg` | Office floor plan: window furniture element |
| `door.svg` | Office floor plan: door furniture element |
| `shelf.svg` | Office floor plan: shelf furniture element |
| `sofa.svg` | Office floor plan: sofa furniture element |
| `plant.svg` | Office floor plan: plant furniture element |
| `cooler.svg` | Office floor plan: water cooler furniture element |
| `blackboard.svg` | Office floor plan: blackboard furniture element |
| `wardrobe.svg` | Office floor plan: wardrobe furniture element |
| `cash.svg` | Office floor plan: cash desk / register furniture element |
| `calendar.svg` | Office floor plan header, opens the date picker |

Note: the `WALL` layout element type intentionally has **no icon** — it always renders as a plain
solid bar (see `frontend/src/components/OfficeCanvas.tsx`), since it represents structure, not
furniture. It can be drawn at any angle via its `rotation` field, so walls/corridors aren't limited
to axis-aligned rectangles.
