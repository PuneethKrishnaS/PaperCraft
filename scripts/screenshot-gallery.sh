#!/usr/bin/env bash
# Screenshots the generated object-gallery HTML pages into labeled PNG contact sheets.
#
# Brave's --screenshot CLI flag hangs on startup in some environments, so we prefer a
# real chrome-headless-shell binary and fall back to Brave only if none is found.
set -euo pipefail
cd "$(dirname "$0")/.."
DIR="assets/object-gallery"

find_headless_shell() {
  local candidates=(
    "${HEADLESS_SHELL:-}"
    "$HOME/.config/HyperFrames/cli-browser"/*/chrome-headless-shell-linux64/chrome-headless-shell
    "$HOME/.cache/remotion"/*/chrome-headless-shell-linux64/chrome-headless-shell
    "$PWD/node_modules/.remotion/chrome-headless-shell"/*/chrome-headless-shell
    "$HOME/.cache/puppeteer/chrome-headless-shell"/*/chrome-headless-shell-linux64/chrome-headless-shell
  )
  local c
  for c in "${candidates[@]}"; do
    if [[ -n "$c" && -x "$c" ]]; then printf '%s\n' "$c"; return 0; fi
  done
  return 1
}

if SHELL_BIN="$(find_headless_shell)"; then
  echo "Using headless shell: $SHELL_BIN"
  # 4 columns x 6 rows of 270x228 cards + header/padding.
  WIDTH=1200
  HEIGHT=1620
  for html in "$DIR"/page-*.html; do
    png="${html%.html}.png"
    echo "Screenshotting $(basename "$html") -> $(basename "$png")"
    "$SHELL_BIN" \
      --no-sandbox --disable-gpu --hide-scrollbars --disable-dev-shm-usage \
      --force-device-scale-factor=1 \
      --virtual-time-budget=4000 \
      --window-size="${WIDTH},${HEIGHT}" \
      --screenshot="$(pwd)/$png" \
      "file://$(pwd)/$html" >/dev/null 2>&1
  done
else
  BROWSER="${BROWSER:-/usr/bin/brave-browser-stable}"
  echo "No chrome-headless-shell found; falling back to $BROWSER"
  for html in "$DIR"/page-*.html; do
    png="${html%.html}.png"
    echo "Screenshotting $(basename "$html") -> $(basename "$png")"
    "$BROWSER" \
      --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
      --disable-dev-shm-usage --force-device-scale-factor=1 \
      --no-first-run --no-default-browser-check --disable-extensions \
      --user-data-dir="/tmp/opencode/gallery-$(basename "$html" .html)" \
      --window-size=1200,1620 \
      --screenshot="$(pwd)/$png" \
      "file://$(pwd)/$html" >/dev/null 2>&1
  done
fi

echo "PNG contact sheets written to $DIR"
ls -lh "$DIR"/*.png
