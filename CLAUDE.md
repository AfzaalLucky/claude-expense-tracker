# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build
npm run lint      # ESLint
npm run preview   # preview production build
```

## Architecture

This is a React 19 + Vite app with no routing, no state management library, and no backend. All logic lives in a single component: `src/App.jsx`.

**State** (all in `App.jsx`):
- `transactions` — array of `{ id, description, amount, type, category, date }`
- Form fields: `description`, `amount`, `type`, `category`
- Filter fields: `filterType`, `filterCategory`

**Known bugs (intentional — this is a course starter)**:
- `amount` is stored as a string, so `reduce((sum, t) => sum + t.amount, 0)` does string concatenation instead of numeric addition. The summary totals are wrong.
- A `.delete-btn` CSS class exists in `App.css` but there is no delete button in the UI.

**Data flow**: no persistence — state resets on page refresh. Filtering is computed inline during render by chaining `.filter()` on the `transactions` array.

**Styling**: plain CSS in `src/App.css` and `src/index.css`. No CSS framework.
