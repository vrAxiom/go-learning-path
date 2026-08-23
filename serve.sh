#!/usr/bin/env bash
# Serve the Go Learning Path app locally.
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-8080}"
echo "Serving Go Learning Path at http://localhost:${PORT}"
echo "Press Ctrl+C to stop."
python3 -m http.server "$PORT"
