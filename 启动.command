#!/bin/bash
cd "$(dirname "$0")"
PORT=8787
(sleep 1 && open "http://localhost:$PORT/") &
exec python3 serve.py "$PORT"
