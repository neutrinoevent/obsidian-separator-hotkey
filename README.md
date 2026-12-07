# Separator Hotkey for Obsidian

One shortcut for a frequently typed separator: **Enter twice, `---`, Enter twice**.

This tiny local plugin inserts the literal text `\n\n---\n\n` at the cursor. If text is selected, it replaces the selection. The cursor lands after the inserted text, ready to keep writing.

```text
Previous paragraph

---

Next paragraph
```

## Small by design

- One editor command, registered through Obsidian's plugin API.
- Two runtime files: `main.js` and `manifest.json`.
- No external runtime packages, package installation, compilation, or separate app.
- No network calls, telemetry, clipboard access, shell commands, timers, or background services.
- No additional operating-system permissions or global keyboard monitoring. Obsidian handles the hotkey.

Obsidian plugins run with Obsidian's permissions; they are not individually sandboxed. This plugin's complete executable source is the short `main.js` file, which only registers a command and calls `editor.replaceSelection()` when you invoke it.

## Install

1. In your vault, create `.obsidian/plugins/obsidian-separator-hotkey/`.
2. Copy this repository's `main.js` and `manifest.json` into that folder.
3. Restart Obsidian.
4. Open **Settings → Community plugins**, enable community plugins if needed, and enable **Separator Hotkey**.
5. Open **Settings → Hotkeys**, search for **Separator Hotkey: Insert spaced separator**, and assign an unused shortcut.

For example, try **Cmd+Option+H** on macOS or **Ctrl+Alt+H** on Windows/Linux, provided it does not conflict with another shortcut.

There is no build step. The `require("obsidian")` import uses the API supplied by Obsidian itself.

## Use

Place the cursor in an editable Markdown note and press your shortcut. The command always inserts exactly two newline characters, three hyphens, and two newline characters. Existing surrounding whitespace is preserved. Undo it with Obsidian's normal Undo command.

This inserts literal text rather than simulating keystrokes. It does not run Enter-key behaviors such as continuing a list.

If the exact spacing is unnecessary, Obsidian also includes an **Insert horizontal rule** command that you can assign a hotkey to without installing a plugin.

## Remove

Disable **Separator Hotkey** in **Settings → Community plugins**, then delete its folder from `.obsidian/plugins/`. Existing notes remain unchanged.

## License

[MIT](LICENSE).
