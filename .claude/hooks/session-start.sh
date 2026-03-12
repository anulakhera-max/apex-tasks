#!/bin/bash
set -euo pipefail

# Only run in Claude Code remote (web) sessions
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

echo "Setting up apex-tasks environment..."

cd "${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel)}"

# Install npm dependencies (uses cache-friendly npm install)
echo "Installing npm dependencies..."
npm install

# Generate Prisma client
echo "Generating Prisma client..."
npx prisma generate

# Push DB schema (creates dev.db if missing)
echo "Pushing Prisma schema to SQLite..."
npx prisma db push --skip-generate

echo "apex-tasks environment ready!"
