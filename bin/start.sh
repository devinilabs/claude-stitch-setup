#!/bin/sh
# Bootstrap: installs deps on first run, loads .env, then starts the MCP server.
set -e

PLUGIN_DIR="$(cd "$(dirname "$0")/.." && pwd)"
MARKER="$PLUGIN_DIR/.deps-installed"

# First-run: install node dependencies
if [ ! -f "$MARKER" ] || [ ! -d "$PLUGIN_DIR/node_modules" ]; then
  echo "[stitch-mcp] First-time setup: installing dependencies..." >&2
  (cd "$PLUGIN_DIR" && npm install --silent --no-audit --no-fund --omit=dev) >&2
  touch "$MARKER"
  echo "[stitch-mcp] Setup complete." >&2
fi

# Load .env if present so STITCH_API_KEY is available
if [ -f "$PLUGIN_DIR/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  . "$PLUGIN_DIR/.env"
  set +a
fi

exec node "$PLUGIN_DIR/bin/stitch-mcp-server.mjs"
