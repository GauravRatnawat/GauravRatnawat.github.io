#!/bin/sh
# Compile components/*.jsx into app.js. Rerun after editing any .jsx, then commit app.js and index.html.
# Order matters: top.jsx defines the shared hooks and helpers the rest use.
set -eu
cd "$(dirname "$0")"
files="components/top.jsx components/work.jsx components/cases.jsx components/journal.jsx components/terminal.jsx components/skills.jsx components/app.jsx"
for f in $files; do
  [ -f "$f" ] || { echo "missing input: $f" >&2; exit 1; }
done
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT INT TERM
# shellcheck disable=SC2086
cat $files | npx -y esbuild@0.24.0 --loader=jsx --minify --target=es2019 > "$tmp"
mv "$tmp" app.js
trap - EXIT INT TERM
v=$(shasum -a 1 app.js | cut -c1-7)
perl -i -pe "s/app\.js\?v=[^\"]*/app.js?v=$v/" index.html
echo "built app.js ($(wc -c < app.js | tr -d ' ') bytes, cache tag v=$v)"
