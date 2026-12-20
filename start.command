#!/bin/bash
# Starts Addon Shelf on this Mac and opens it in the browser.
cd "$(dirname "$0")" || exit 1
PORT=8123
IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)
echo "Addon Shelf is running at http://localhost:$PORT"
if [ -n "$IP" ]; then
  echo "On your phone (same Wi-Fi): http://$IP:$PORT"
fi
echo "Press Ctrl+C to stop."
(sleep 1; open "http://localhost:$PORT") &
python3 -m http.server "$PORT" --bind 0.0.0.0
