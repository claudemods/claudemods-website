#!/bin/sh
# Opens the demo at http://localhost:8765 (YouTube music does not play when the page is opened as a file).
cd "$(dirname "$0")" || exit 1
(sleep 1; xdg-open http://localhost:8765/index.html) &
exec python3 -m http.server 8765 --bind 127.0.0.1
