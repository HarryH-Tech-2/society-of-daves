#!/usr/bin/env bash
# Renders scripts/brand-images.html into public/images/stripe/*.png
# (Stripe logo and icon, and the pictures shown at checkout). Needs agent-browser.
set -e
cd "$(dirname "$0")/.."
src="file:///$(pwd -W 2>/dev/null || pwd)/scripts/brand-images.html"
mkdir -p public/images/stripe
agent-browser set viewport 1300 1100 >/dev/null
for id in icon logo membership gift6 gift12; do
  agent-browser open "$src?id=$id" >/dev/null
  agent-browser wait 400 >/dev/null || true
  agent-browser screenshot "#$id" "public/images/stripe/$id.png" >/dev/null
  echo "public/images/stripe/$id.png"
done
