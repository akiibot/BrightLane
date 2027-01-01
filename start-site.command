#!/bin/zsh
set -e

PROJECT_DIR="$(cd -- "$(dirname -- "$0")" && pwd)"
cd "$PROJECT_DIR"

echo "Brightlane Creative is running at http://127.0.0.1:4173"
echo "Leave this Terminal window open while you use the site. Press Control-C to stop it."
exec /usr/bin/python3 -m http.server 4173 --bind 127.0.0.1
