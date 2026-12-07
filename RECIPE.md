# Equinox

Herdr's Terminals look, in light and in dark. Tabs sit in the title bar, each pane is a rounded card with its own header, and the whole window follows the appearance: the system's, or the one set in Settings. Dark mode keeps the original Terminals colours. Light mode is a matching white-card version. Ramz Mono comes with it and is the default font, with ligatures and Herdr's right-to-left text turned on, and Settings' font picker still works.

![Equinox](preview.png)

## What you see

Top to bottom, inside a 6px window padding with 8px gaps:

1. **Title bar, 38px, draggable.** On macOS it starts 72px in, leaving room for the window buttons at (16, 18). From left to right:
   - A space picker pill, 30px tall: the space's avatar and its name (at most 160px, then truncated), in 13px text. The avatar is the one the spaces sidebar in Herdr's main layout draws: an 18px square with 5px corners in the space's colour, holding the name's leading emoji or its first letter in bold white.
   - A tray, 36px tall with 16px corners, holding one tab per tab of the space. Each tab is up to 260px wide with 13px corners. As more tabs open they shrink to 140px; past that the tray scrolls sideways and keeps the shown tab in view. It shows a 26px program tile with 7px corners, the tab name, and the lead pane's folder (`~` for home) in dim text.
   - A gap that fills the rest of the bar.
   - A command-palette button and a new-tab button, 17px icons.
   - On Linux and Windows only, round minimize, maximize/restore and close buttons, 24px.
2. **Panes.** The shown tab's panes, each one a card with 12px corners, a 1px border and 8px between cards. A lone pane is still drawn as a card. With several panes, all but the focused one are veiled: the terminal background colour laid over them at 30%. Each card has a 38px header holding the program icon, the title in 14px semibold, the folder when the title doesn't already show it, a git branch chip (22px tall, at most 180px, with a branch icon) when the folder is in a repo, the agent's status, a **Bottom** button while the terminal is scrolled back into history, and split right, split down, zoom/unzoom and close buttons.

Colours:

| Part | Dark | Light |
|---|---|---|
| Window background (`canvas`) | `#131619` | `#eceef1` |
| Card (`surface`) | `#17191c` | `#ffffff` |
| Terminal background | `#131619` | `#ffffff` |
| Card border (`border`) | `#25282c` | `#dcdfe3` |
| Focused card border (`input`) | `#33363b` | `#c6cbd1` |
| Tab tray | `#1e2124` | `#e2e4e7` |
| Shown tab | `#35383b` | `#ffffff` |
| Shown tab edge | `#4a4d50` | `#cfd1d4` |
| Pill and button background | `#25282b` | `#ffffff` |
| Text | `#e8e9eb` | `#1b1d21` |
| Unselected tab name | `#c4c5c7` | `#3f4144` |
| Dim text (folders) | `#8b8f95` | `#62676f` |
| Accent | `#3b82f6` | `#2563eb` |
| Selection | `#264f78` | `#cfe0fc` |

The dark theme's terminal colours are Herdr's graphite palette; the light theme's are paper's.

The bar and the pane headers take their colours from whichever theme is shown, so another theme picked in Settings (ink, moss, paper, ...) recolours them too. Each is a mix of the theme's `canvas` toward its `foreground`:

| Bar part | Dark theme | Light theme |
|---|---|---|
| Tray | 5% | 5% |
| Shown tab | 16% | `surface` |
| Shown tab edge | 26% | 14% |
| Button hover | 17% | 9% |
| Pill and button background | 8.5% | `surface` |
| Unselected tab name | `foreground` 17% toward `canvas` | same |

A theme counts as dark when its `canvas` luminance is under half. In the pane headers, the title is `foreground` (`muted` when the pane isn't focused), the folder is `dim`, and the buttons are `dim` mixed toward `surface` (40% dark, 28% light).

## How it behaves

- **Appearance:** Settings → Appearance set to System follows macOS light or dark mode; set to Light or Dark, it stays there. The theme files, the bar and the pane headers all switch together.
- **Themes:** picking another dark or light theme for Equinox in Settings recolours the cards, terminals, bar and headers together.
- **Agent status:** when a tab's lead pane is working, blocked or done, a dot appears on the top-right corner of its program tile, 11px, in that status's theme colour, ringed in the tray colour. No dot when idle. In the pane's own header, working is a spinner (13px, `working`, one turn per 900ms), blocked is a **Needs you** badge (`blocked` text on `blocked` at 15% opacity), and done is a 7px `done` dot.
- **Scrolled back:** while a terminal shows history instead of its live screen, its header shows **Bottom** in the accent colour; a click returns it to the live screen. It doesn't show on a program's alternate screen.
- **Lead pane:** a tab speaks for its focused pane, else its agent pane, else its first pane.
- **Space colour:** a colour given to a space in the main layout's sidebar shows on its avatar here at once; a space with none is teal (`#22a99a`).
- **Clicks:** the space pill opens the space picker (a 640px popup, 80% of the window's height). A tab selects it, and a right-click on it opens the tab menu. ⌘ opens the command palette, + makes a new tab in this space. A click on a pane header focuses that pane, and its buttons split, zoom or close it.
- **Hovers:** an unselected tab gets a faint fill (`#ffffff07` dark, `#0000000a` light). Header buttons and bar icons brighten.
- **Focus:** clicking a pane lifts its veil and veils the one you left. A zoomed tab, or a dialog taking the keyboard, isn't veiled, and clicks go through the veil.
- **Wheel:** scrolling up or down over the tray shows the previous or next tab: one per wheel notch, or for a touchpad one after about 20px of swipe, then one per 60px, at most one every 100ms. A sideways swipe scrolls the tray.
- **Dragging:** dragging the title bar moves the window and a double-click maximizes it. Panes move by the app's own grip.
- **Fonts:** the layout sets no font or size, so Settings' terminal font, panel font and size apply here as in any layout. The installer makes Ramz Mono the default and turns on its ligatures (`=>`, `!=`, `->` join into one glyph) where `settings.json` doesn't already say, and once moves a font still set to the formerly bundled Fira Code to Ramz Mono; `font_ligatures` has no switch in Settings, only in `settings.json`. Ramz Mono is Fira Code's Latin and ligatures with Cascadia Code's Arabic, each Arabic letter in its own column. Where `settings.json` doesn't say, the installer also turns on Herdr's `terminal_rtl`, off by default, so Arabic reads right to left. Herdr notes that programs that reorder right-to-left text themselves, such as terminal Emacs, then show it reversed, that right-to-left columns separated by spaces can swap, and that some Arabic letters may stay disconnected.

## Built from

- `layouts/equinox.json`: a root `column` with no title bar (`"titlebar": "none"`), `"theme": { "light": "equinox-light", "dark": "equinox-dark" }`, no `font`, `ui_font` or `font_size`, `"background": "canvas"`, `padding [6, 6]`, `gap 8`, and the preview at `layouts/equinox.svg`. It has two blocks:
  - `tabs`: 38px, `window_drag`, content `{ "mod": "equinox-bar" }`.
  - `main`: `{ "tab": "active" }`, with `pane` set to header `{ "mod": "equinox-pane" }` at 38px, background `surface`, border 1px `border`, focus 1px `input`, radius 12, gap 8, `veil: 0.3`, `lone: true`.
- `themes/equinox-dark.json` and `themes/equinox-light.json`: the terminal colours (background, foreground, selection, cursor and 16 ANSI colours) plus `colors` for every panel colour, all as `#rrggbb`.
- `mods/equinox-bar`: the title bar. It reads `spaces()`, `panes()`, `theme()`, `home()`, `window()` and `shared("space.colors")` (space id to `ansi1`..`ansi6` or `#rrggbb`). It calls `tab.select`, `tab.new`, `tab.prev`, `tab.next`, `app.palette` and the `window.*` commands, keeps the tray in a `ScrollHandle` (`overflow_x_scroll`, `track_scroll`, `scroll_to_item` when the shown tab changes or a tab before it resizes), and opens the shipped `picker` and `menu` mods. Its icons are SVGs in its own folder, and `fonts/` holds Ramz Mono 1.100 (Light, Regular, Medium, SemiBold, Bold) with its OFL licence. Herdr loads those files at start, so Ramz Mono is in the font list even where it isn't installed.
- `mods/equinox-pane`: the pane header (`props().pane`). It reads `panes()` (title, cwd, `branch`, `status`, `scroll.from_bottom`), `home()` and `theme()`, calls `pane.focus`, `pane.split`, `pane.zoom`, `pane.close` and `terminal.scroll {terminal, to: "bottom"}`, and uses the shipped `mods/pane/*.svg` icons and `mods/workspace-chrome/` `git-branch`, `spinner` and `chevron-down` icons.
- Both mods build their colours from `theme()` on each render, with a small `mix(a, b, k)` over `#rrggbb` values.
- Neither mod runs programs, reaches the network or reads files.

## Watch out

- A layout's `colors` apply in both appearances, so a fixed hex value there pins the layout to one look. That is why Herdr's Terminals stays dark. Keep per-appearance colours in the theme files, and use colour names (`surface`, `border`, `input`, `canvas`) in the layout.
- Theme files take `#rrggbb` only. Leave the alpha colours (`hover`, `selected`) out and let Herdr derive them.
- Decide light or dark from the theme's own colours (`canvas`, `surface`), not `settings().dark`: a picked theme is what's drawn. `mix` reads only the first six hex digits, so pass it opaque colours (`canvas`, `foreground`, `surface`, `dim`), never `border` or `hover`.
- A layout's `font`, `ui_font` or `font_size` beats Settings and locks its picker and stepper. Equinox leaves all three out. Ramz Mono is the default through `settings.json` instead, which `install.sh` fills only where a key is missing: `font`, `ui_font`, `font_ligatures: true` and `terminal_rtl: true`. On the install that removes the formerly bundled Fira Code from `mods/equinox-bar/fonts/`, a `font` or `ui_font` set to Fira Code becomes Ramz Mono; later installs leave a Fira Code picked in Settings alone (`--no-font` skips both).
- The avatar's colour table (`ansi6` `#22a99a`, `ansi3` `#e3814f`, `ansi4` `#5b8def`, `ansi5` `#8b7cf6`, `ansi2` `#3fae6a`, `ansi1` `#d9649a`) and its emoji rule are copied from Herdr's `spaces` mod. If Herdr changes them there, copy them again.
- Tabs need `flex_shrink(1)` with `min_w(140)` inside the scrolling tray: without the minimum they shrink to nothing and never overflow.
- Herdr refreshes a header only when its terminal moves between the live screen, history and the alternate screen, not on every scrolled line, so the **Bottom** button shows no line count: it would go stale.
- The bundled fonts load from `mods/equinox-bar/fonts/`. Moving them breaks Ramz Mono on machines that don't have it installed.
- On Linux and Windows the bar draws the window buttons itself; on macOS they come from the system, at `traffic_lights`.

## Done when

- `herdr-app check` passes for `mods/equinox-bar` and `mods/equinox-pane`, and `herdr-app status` shows no errors with Equinox shown.
- With Appearance set to Dark, the bar, cards and pane headers match Herdr's Terminals layout.
- With Appearance set to Light, the window background is `#eceef1`, cards and terminals are white, and the shown tab is a white pill in a `#e2e5e9` tray.
- Switching System, Light and Dark in Settings recolours the bar, the headers and the terminals together, with no restart.
- Picking ink for Equinox's dark theme gives a blue-grey tray (`#191e26`) and matching tabs; picking paper for its light theme gives a `#efefee` tray.
- Ramz Mono shows in Settings' font list even on a machine without it installed.
- After a fresh install, a line of Arabic words printed in a terminal draws in Ramz Mono, one letter per column, and reads right to left.
- Picking another font or size in Settings changes it in Equinox.
- After a fresh install, `=>` and `!=` in a terminal draw as single ligature glyphs.
- A working agent shows a `working`-coloured dot on its tab tile and a spinner in its pane header; when it goes idle, both go away.
- With 12 tabs open the tray scrolls; selecting the last tab brings it into view, and scrolling the wheel over the tray steps through tabs.
- The space pill's avatar has the same colour and letter as that space's row in the main layout's sidebar.
- A pane in a git repo shows its branch in the header; outside one, no chip.
- With two panes side by side, the one without focus is visibly faded and clicking it swaps which one is faded.
- Scrolling a terminal up shows **Bottom**; clicking it returns to the live screen and the button goes.
