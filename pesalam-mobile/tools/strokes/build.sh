#!/bin/sh
# Rebuilds lib/strokeData.ts. Needed only when a lesson uses a letter that is not there yet (macOS only).
# Usage: tools/strokes/build.sh NotoSansTamil_400Regular.ttf "அ ஆ கு ..."   (list every letter, old and new)
# A new shape also needs its pen order in build.mjs: draw its numbered segments with sheet.mjs first.
set -e
here=$(cd "$(dirname "$0")" && pwd); tmp=$(mktemp -d)
swift "$here/shape.swift" "$1" "$2" "$tmp"
node "$here/build.mjs" "$tmp" "$here/../../lib/strokeData.ts"
