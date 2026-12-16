#!/usr/bin/env bash
# Build + sync the iOS app for a physical iPhone that talks to the dev server on this Mac.
# The phone can't use "localhost", so the bundle is built with this Mac's Wi-Fi IP address.
set -euo pipefail

PORT="${PORT:-5173}"
IFACE="${IFACE:-en0}"
IP="$(ipconfig getifaddr "$IFACE" || true)"

if [ -z "$IP" ]; then
	echo "No IP address on $IFACE. Connect this Mac to Wi-Fi (or set IFACE=<interface>)." >&2
	exit 1
fi

API_BASE="http://$IP:$PORT"

if ! curl -fsS -m 3 "$API_BASE/api/stats" >/dev/null; then
	echo "Dev server not reachable at $API_BASE." >&2
	echo "Run 'npm run dev:mobile' in the repo root, and allow incoming connections if macOS asks." >&2
	exit 1
fi

echo "Using API at $API_BASE"
export VITE_API_BASE="$API_BASE"
npm run sync:ios
npx cap open ios
