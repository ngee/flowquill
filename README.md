# Flowquill

Flowquill is a simple, good-looking diagram editor for anyone who wants to draw a process, workflow or flow of work without learning BPMN piece by piece.

BPMN is a powerful notation, but its rules and its many symbols can get in the way when you just want to show how something works. Flowquill keeps what matters: shapes, swimlanes and arrows, with clean lines and modern colours. You can use any combination of them.

Use it to:

- sketch a business process before you build it
- explain a workflow to colleagues or customers
- show a process step by step in a presentation
- map out who does what across teams, with swimlanes

Your diagrams should look good on screen and on a slide, not like a 1980s flowchart. Flowquill's shapes, glass-style panels and soft shadows are designed for that.

Flowquill is a desktop app for Mac, built with Electron.

## Features

- Process shapes: start and end events, tasks, gateways, intermediate events, sequence flow
- Free shapes: step bands, chevrons, icon shapes, process steps, roles, notes
- Free-floating text
- Swimlanes and swimlane groups, with "+" to add a lane below
- Auto-docking connectors with labels (for example "Yes" / "No")
- Snap to grid, zoom, undo and redo
- Edit labels by selecting a shape and typing, or with F2 or double-click
- Save and open `.flowquill` files, export SVG and PNG
- Your last work is kept automatically on the computer

## Running the app from source

Requirements: Node.js 20 or newer.

```sh
npm install
npm start
```

## Building the Mac app

```sh
npm run pack:mac   # app folder only, for quick testing
npm run dist:mac   # installer disk image (.dmg)
```

The disk image is written to `dist/`, for example `dist/Flowquill-0.1.0-arm64.dmg`. Open it and drag Flowquill to Applications.

The app is signed with a Developer ID certificate, but it is not yet notarized by Apple. The first time you open it, macOS may show a warning. Right-click the app and choose Open to continue.

## Keyboard shortcuts

| Action | Shortcut |
| --- | --- |
| Save / Open | Cmd+S / Cmd+O |
| Undo / Redo | Cmd+Z / Cmd+Shift+Z |
| Edit the selected shape's label | Enter, F2, or just start typing |
| Delete the selected item | Delete or Backspace |
| Deselect | Escape |

On Windows, use Ctrl instead of Cmd.

## Files

A `.flowquill` file is plain JSON with the diagram's shapes and connectors. You can open it in any text editor.

## Security

- The app loads nothing from the internet and sends no data anywhere.
- The page runs with a strict Content Security Policy.
- The app is sandboxed, has no access to Node.js, and asks for no system permissions.
- Files are only written to locations you pick in a save dialog.
- Diagrams you have not saved are kept in the browser storage on your computer, unencrypted.

## Project layout

- `index.html`: the editor (all of the app's drawing and interface code)
- `main.js`: the desktop window, file dialogs, and window rules
- `preload.js`: the small, safe bridge between the page and the desktop app
- `build/icon.icns`: the app icon

## License

MIT License. See [LICENSE](LICENSE).

---

Enjoy, and may your processes always flow!

```
  ┌────────┐     ┌────────┐
  │  Idea  │────▶│  Plan  │
  └────────┘     └───┬────┘
                     ▼
                 Flowquill
```
