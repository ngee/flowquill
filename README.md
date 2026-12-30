# Flowquill

Flowquill is a simple diagram editor for drawing processes. Drag shapes and swimlanes onto the canvas, connect them, and label them. Shapes dock to each other automatically, and the grid helps you line things up.

It is a desktop app for Mac, built with Electron. It is not a strict BPMN modeller: you can use any combination of shapes and text.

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

The app is not code-signed. macOS will warn the first time you open it. Right-click the app and choose Open to continue.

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

Private project. All rights reserved.
