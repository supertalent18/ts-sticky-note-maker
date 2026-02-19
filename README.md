# Sticky Notes

A single-page web application for sticky notes: create, move, resize, and delete notes by dragging. Built with React and TypeScript (no UI component libraries).

## Requirements

- Node.js 18+
- npm (or yarn/pnpm)

## Commands

**You must start the dev server first; the app is not a static file you can open directly.**

```bash
# 1. Install dependencies (once)
npm install

# 2. Start the development server
npm run dev
```

Then open in your browser: **http://localhost:5173** (include `http://` and use port 5173).

To stop the server: press `Ctrl+C` in the terminal.

```bash
# Production build (output in dist/)
npm run build

# Serve the production build locally
npm run preview
```

## Features

- **Create note**: Toolbar “+ Add note” or double-click on the board. New notes get a default size and position.
- **Move note**: Drag a note by its body (not the resize handle or text area).
- **Resize note**: Drag the small handle at the bottom-right corner of a note.
- **Delete note**: Drag a note over the trash zone (bottom-right) and release to remove it.
- **Edit text**: Click inside a note and type.
- **Bring to front**: Click on a note (without dragging) to move it above overlapping notes.
- **Colors**: Use the color dots at the top of each note to change its color.
- **Persistence**: Notes are saved to `localStorage` and restored on load.
- **Save to server**: “Save to server” sends notes to a mocked async API (see console).

## Browsers

Target: latest Chrome (Windows/macOS), Firefox, Edge. Minimum viewport 1024×768.

---

## Architecture

The app is structured around a single source of truth for notes in React state. **`useNotes`** is a custom hook that holds the list of notes and exposes actions: `addNote`, `updateNote`, `removeNote`, `bringToFront`, and `saveToApi`. It initializes from `localStorage` and persists on every change. The optional “Save to server” flow is implemented via an async mock in **`api.ts`** that simulates a REST call.

The UI is split into **`Board`**, **`Note`**, and **`TrashZone`**. The board is the main canvas: it renders the toolbar (add note, save to API), all notes, and the trash zone. It also handles double-click-to-add by mapping click coordinates to board-relative positions. Each **`Note`** is a controlled component that receives a note object and update/remove/bring-to-front callbacks. Move and resize are implemented with pointer events: the note captures pointer down on the note body or resize handle, then listens for `pointermove`/`pointerup` on the window and updates the note’s position or size via `onUpdate`. Drag-over-trash is detected in the same move handler by intersecting the pointer with the trash zone’s `getBoundingClientRect()`; the board holds a single `isOverTrash` flag and passes it to **`TrashZone`** for highlight and to notes for optional feedback. Deletion happens on pointer up when the cursor is over the trash. No drag-and-drop library is used.

Styling is done with plain CSS (including CSS modules for components). Note colors and layout are chosen to keep the implementation small and readable while meeting the required and bonus features.
