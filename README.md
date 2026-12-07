# Equinox for Herdr

A [Herdr](https://herdr.dev) layout: the Terminals look, in light and dark. It follows your system's appearance, or the one set in Settings. The dark mode keeps the original Terminals colours. [Ramz Mono](https://github.com/m7mdra/ramz-mono) comes bundled and is the default font, with its ligatures on, and Settings' font picker still works.

![Equinox in dark and light](preview.png)

- Follows light and dark: the system's appearance, or the one set in Settings.
- The bar and pane headers take their colours from whichever theme you pick.
- Pane headers show the git branch, the agent's status (working, needs you, done) and a **Bottom** button when you've scrolled back.
- Panes without focus are slightly faded.
- The space pill shows the space's avatar and colour from the main layout's sidebar.
- Tabs shrink, then scroll, when there are many; the wheel steps through them.
- Ramz Mono bundled: Fira Code's Latin and ligatures, with Arabic that keeps to the terminal's columns. Settings' font picker still works.

## Install

```sh
git clone https://github.com/m7mdra/herdr-equinox.git
./herdr-equinox/install.sh
```

The script copies the layout, its two themes and its two mods into `~/.config/herdr-app` (or `$HERDR_APP_HOME`), checks the mods and switches to Equinox. Where your `settings.json` doesn't say, or names the Fira Code an earlier Equinox bundled, it sets Ramz Mono as the font and turns on ligatures (`font_ligatures`); run `./install.sh --no-font` to skip that. Apart from that, it only touches Equinox's own files.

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
