#!/bin/sh
# Managed workspace fallback: the supplied .git is empty and read-only.
set -eu
portfolio_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
if test -f "$portfolio_root/.git/HEAD"; then
  exec git -C "$portfolio_root" "$@"
fi
exec git --git-dir="$portfolio_root/.evolution-git" --work-tree="$portfolio_root" "$@"
