#!/bin/sh
# Build the packs, type-check the scripts and run them against a stand-in game.
# Needs Node and Python with Pillow. First run: (cd tests && npm install)
set -e
cd "$(dirname "$0")"
python3 ../tools/build.py
python3 links.py
rm -rf .work && mkdir .work
cp ../packs/BP/scripts/*.js smoke.mjs ids.mjs .work/
cd .work
npx tsc --noEmit --allowJs --checkJs --strict false --target es2022 --module es2022 \
  --moduleResolution bundler --skipLibCheck main.js
echo "type check OK"
node smoke.mjs > smoke.log 2>&1 || { cat smoke.log; exit 1; }
grep -vE "boss OK|fills" smoke.log
node ids.mjs
