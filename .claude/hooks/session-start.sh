#!/bin/bash
# SessionStart hook for Claude Code on the web.
# Installs dependencies so `pnpm run build` (tsc + vite) works in cloud sessions.
# Runs only in Claude Code's remote/web environment.
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}"

# This repo has no linter or test framework configured (no eslint/vitest/jest
# config or test files as of this writing) — only a pnpm/Vite/React/TS build.
# `pnpm install` (not --frozen-lockfile) lets the container cache node_modules
# across sessions.
if [ -f pnpm-lock.yaml ]; then
  pnpm install
fi
