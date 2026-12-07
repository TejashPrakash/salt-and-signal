#!/usr/bin/env bash
# Retry the Gemini build session until it stops producing an error.
set -u
cd "C:/Make Fun/work/pointclick2" || exit 1
set -a; . ~/.makefun/gemini.env; set +a
export GEMINI_CLI_TRUST_WORKSPACE=true
for i in $(seq 1 12); do
  echo "=== attempt $i $(date -u +%H:%M:%S)"
  out=$(gemini -m gemini-3-flash-preview --resume latest --approval-mode yolo \
    -p "Continue the build from exactly where you stopped. Finish every remaining file for SALT & SIGNAL listed in the brief, then print the file list and the click path." 2>&1)
  echo "$out" | tail -20
  if echo "$out" | grep -qE "status: 503|RESOURCE_EXHAUSTED|status: 429"; then
    echo "--- retrying after backoff"
    sleep 30
    continue
  fi
  echo "=== finished cleanly"
  break
done
echo "=== loop done $(date -u +%H:%M:%S)"
