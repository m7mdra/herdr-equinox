#!/bin/sh
# Copies Equinox into the Herdr app's home and shows it. Re-run after `git pull` to update.
# Where settings.json doesn't say, sets Fira Code as the terminal and panel font and turns its
# ligatures on; --no-font skips that.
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
# Replaced whole, so files removed from the repo go too.
for mod in equinox-bar equinox-pane; do
  rm -rf "$home/mods/$mod"
  cp -R "$here/mods/$mod" "$home/mods/$mod"
done
echo "Installed Equinox into $home"

if [ "$set_font" = 1 ]; then
  if command -v python3 >/dev/null 2>&1; then
    python3 - "$home/settings.json" <<'EOF'
import json, os, sys

path = sys.argv[1]
settings = {}
if os.path.exists(path):
    with open(path) as f:
        settings = json.load(f)
defaults = {"font": "Fira Code", "ui_font": "Fira Code", "font_ligatures": True}
added = [key for key in defaults if key not in settings]
for key in added:
    settings[key] = defaults[key]
if added:
    with open(path, "w") as f:
        f.write(json.dumps(settings, indent=2) + "\n")
    print("Set Equinox's font defaults in settings.json: " + ", ".join(added))
else:
    print("Kept your font settings from settings.json")
EOF
  else
    echo "To use Fira Code, pick it in Settings > Look (it ships with Equinox)."
  fi
fi

if command -v herdr-app >/dev/null 2>&1; then
  herdr-app check "$home/mods/equinox-bar"
  herdr-app check "$home/mods/equinox-pane"
  herdr-app do layout.switch '{"name":"equinox"}' >/dev/null 2>&1 \
    && echo "Switched to Equinox" \
    || echo "Open Herdr and pick Equinox in Settings > Look"
fi
