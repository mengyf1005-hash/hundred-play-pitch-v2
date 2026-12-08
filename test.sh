#!/bin/bash
set -e
# Validates The Hum Cartographer pitch: exactly 4 lines, <=120 words, <=800 chars.
cd "$(dirname "$0")"
echo "Checking entry.txt..."
test -f entry.txt
LINES=$(wc -l < entry.txt)
WORDS=$(wc -w < entry.txt)
CHARS=$(wc -m < entry.txt)
echo "Lines: $LINES, Words: $WORDS, Chars: $CHARS"
test "$LINES" -eq 4
test "$WORDS" -le 120
test "$CHARS" -le 800
# Each line must be non-empty
awk 'NF==0 { print "Empty line found"; exit 1 }' entry.txt
echo "All checks passed: exactly 4 lines, $WORDS words, $CHARS chars."
