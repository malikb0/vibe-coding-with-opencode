#!/usr/bin/env bash
# Fail if private/internal environment details leak into publishable files.
# Patterns are deliberately generic: this script must never embed the very
# usernames, ports, or model names it is meant to catch.
set -u
cd "$(dirname "$0")/.."

PATTERNS='127\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}'
PATTERNS+='|:(1234|8085)\b'
PATTERNS+='|/(home|Users)/[A-Za-z0-9._-]+'
PATTERNS+='|[A-Za-z]:[\\/]Users[\\/]'
PATTERNS+='|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|Bearer [A-Za-z0-9._-]{24,}'
PATTERNS+='|BEGIN (RSA |OPENSSH |EC )?PRIVATE KEY'

HITS=$(find . -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.md' \) \
  -not -path './internal/*' -not -path './.git/*' -not -path './node_modules/*' \
  -exec grep -nIiE "$PATTERNS" {} + 2>/dev/null)

if [ -n "$HITS" ]; then
  echo "LEAK CHECK FAILED:"; echo "$HITS"; exit 1
fi
echo "Leak check passed: no private paths, endpoints, keys, or env details in publishable files."
