#!/bin/sh
# Copies Equinox into the Herdr app's home and shows it. Re-run after `git pull` to update.
# Where settings.json doesn't say, or names the Fira Code an earlier Equinox bundled, sets Ramz Mono
# as the terminal and panel font. Where it doesn't say, turns on ligatures and Herdr's
# right-to-left text. --no-font skips all of that.
set -eu

set_font=1
[ "${1:-}" = "--no-font" ] && set_font=0

here=$(cd "$(dirname "$0")" && pwd)
home=${HERDR_APP_HOME:-$HOME/.config/herdr-app}

if [ ! -d "$home" ]; then
  echo "No Herdr home at $home (open Herdr once, or set HERDR_APP_HOME)." >&2
  exit 1
fi

mkdir -p "$home/layouts" "$home/themes" "$home/mods"
cp "$here/layouts/equinox.json" "$here/layouts/equinox.svg" "$home/layouts/"
cp "$here/themes/equinox-dark.json" "$here/themes/equinox-light.json" "$home/themes/"
# Only the install that removes the bundled Fira Code moves settings off it.
drops_fira=0
[ -f "$home/mods/equinox-bar/fonts/FiraCode-Regular.ttf" ] && drops_fira=1
# Replaced whole, so files removed from the repo go too.
for mod in equinox-bar equinox-pane; do
  rm -rf "$home/mods/$mod"
  cp -R "$here/mods/$mod" "$home/mods/$mod"
done
echo "Installed Equinox into $home"

if [ "$set_font" = 1 ]; then
  if command -v python3 >/dev/null 2>&1; then
    python3 - "$home/settings.json" "$drops_fira" <<'EOF'
import json, os, sys

path, drops_fira = sys.argv[1], sys.argv[2] == "1"
settings = {}
if os.path.exists(path):
    with open(path) as f:
        settings = json.load(f)
defaults = {"font": "Ramz Mono", "ui_font": "Ramz Mono", "font_ligatures": True, "terminal_rtl": True}
# Ramz Mono draws the same Latin and ligatures as Fira Code.
moved = [key for key in ("font", "ui_font") if drops_fira and settings.get(key) == "Fira Code"]
added = [key for key in defaults if key not in settings]
for key in moved + added:
    settings[key] = defaults[key]
if moved or added:
    with open(path, "w") as f:
        f.write(json.dumps(settings, indent=2) + "\n")
if moved:
    print("Switched Fira Code to Ramz Mono in settings.json: " + ", ".join(moved))
if added:
    print("Set Equinox's defaults in settings.json: " + ", ".join(added))
if "terminal_rtl" in added:
    print('If a program shows Arabic reversed, set "terminal_rtl": false in settings.json.')
if not (moved or added):
    print("Kept your settings.json as it was")
EOF
  else
    echo "To use Ramz Mono, pick it in Settings > Look (it ships with Equinox)."
    echo "For Arabic in terminals, set \"terminal_rtl\": true in settings.json."
  fi
fi

if command -v herdr-app >/dev/null 2>&1; then
  herdr-app check "$home/mods/equinox-bar"
  herdr-app check "$home/mods/equinox-pane"
  herdr-app do layout.switch '{"name":"equinox"}' >/dev/null 2>&1 \
    && echo "Switched to Equinox" \
    || echo "Open Herdr and pick Equinox in Settings > Look"
fi
