#!/bin/sh
# Copies Equinox into the Herdr app's home and shows it. Re-run after `git pull` to update.
set -eu

here=$(cd "$(dirname "$0")" && pwd)
home=${HERDR_APP_HOME:-$HOME/.config/herdr-app}

if [ ! -d "$home" ]; then
  echo "No Herdr home at $home (open Herdr once, or set HERDR_APP_HOME)." >&2
  exit 1
fi

mkdir -p "$home/layouts" "$home/themes" "$home/mods"
cp "$here/layouts/equinox.json" "$here/layouts/equinox.svg" "$home/layouts/"
cp "$here/themes/equinox-dark.json" "$here/themes/equinox-light.json" "$home/themes/"
for mod in equinox-bar equinox-pane; do
  mkdir -p "$home/mods/$mod"
  cp -R "$here/mods/$mod/." "$home/mods/$mod/"
done
echo "Installed Equinox into $home"

if command -v herdr-app >/dev/null 2>&1; then
  herdr-app check "$home/mods/equinox-bar"
  herdr-app check "$home/mods/equinox-pane"
  herdr-app do layout.switch '{"name":"equinox"}' >/dev/null 2>&1 \
    && echo "Switched to Equinox" \
    || echo "Open Herdr and pick Equinox in Settings > Look"
fi
