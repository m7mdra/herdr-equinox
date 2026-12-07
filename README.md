# Equinox for Herdr

A [Herdr](https://herdr.dev) layout: the Terminals look, in light and dark. It follows your system's appearance, or the one set in Settings. The dark mode keeps the original Terminals colours. [Ramz Mono](https://github.com/m7mdra/ramz-mono) comes bundled and is the default font, with ligatures and Herdr's right-to-left text turned on, and Settings' font picker still works.

![Equinox in dark and light](preview.png)

- Follows light and dark: the system's appearance, or the one set in Settings.
- The bar and pane headers take their colours from whichever theme you pick.
- Pane headers show the git branch, the agent's status (working, needs you, done) and a **Bottom** button when you've scrolled back.
- Panes without focus are slightly faded.
- The space pill shows the space's avatar and colour from the main layout's sidebar.
- Tabs shrink, then scroll, when there are many; the wheel steps through them.
- Ramz Mono bundled: Fira Code's Latin and ligatures, with Arabic that keeps to the terminal's columns. Settings' font picker still works.
- Right-to-left text on (`terminal_rtl`), so Arabic in a terminal reads right to left.

## Install

```sh
git clone https://github.com/m7mdra/herdr-equinox.git
./herdr-equinox/install.sh
```

The script copies the layout, its two themes and its two mods into `~/.config/herdr-app` (or `$HERDR_APP_HOME`), checks the mods and switches to Equinox. Where your `settings.json` doesn't say, it sets Ramz Mono as the font and turns on ligatures (`font_ligatures`) and right-to-left text (`terminal_rtl`); a `font` or `ui_font` still naming the Fira Code an earlier Equinox bundled also becomes Ramz Mono. Run `./install.sh --no-font` to skip all of that. Apart from that, it only touches Equinox's own files.

`terminal_rtl` is Herdr's, off by default. With it on, programs that reorder right-to-left text themselves, such as terminal Emacs, show it reversed; right-to-left columns separated by spaces can swap, and some Arabic letters may stay disconnected. To turn it off, set `"terminal_rtl": false` in `settings.json`; the installer keeps it.

Or ask your Herdr agent: *"Add the layout from github.com/m7mdra/herdr-equinox"*.

## Update

```sh
cd herdr-equinox && git pull && ./install.sh
```

## Remove

Switch to another layout (`ctrl-shift-l`), then delete `layouts/equinox.*`, `themes/equinox-*.json`, `mods/equinox-bar` and `mods/equinox-pane` from the Herdr home.

## Credits

Based on Herdr's own Terminals layout. Ramz Mono is built on Fira Code (© The Fira Code Project Authors) and Cascadia Code (© Microsoft Corporation, Reserved Font Name Cascadia Code), under the SIL Open Font License 1.1 (`mods/equinox-bar/fonts/OFL.txt`).

`RECIPE.md` describes the layout in full, so it can be rebuilt from scratch.
