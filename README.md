# Palworld Live Map

A small, dependency-free, self-hosted live map for Palworld dedicated servers.
It reads the official Palworld REST API on the server host, keeps movement history locally, and serves a browser UI for live positions and playback.

Discord, server start/stop commands, update automation, and AI integrations are intentionally not included.

## Features

- Live player positions and per-player colors
- English and Korean UI with automatic browser-language detection
- Smooth player follow mode
- Movement trails with curved Bézier rendering
- Date calendar, time slider, playback, and playback speed controls
- Login, logout, level-up, and first-visit events
- Optional base markers and assigned Pal cards from a local JSON file
- Local-only or Tailscale-only access by default
- No frontend dependencies and no build step

## Quick demo

Requires Node.js 22 or newer.

```bash
git clone https://github.com/www622846/palworld-live-map.git
cd palworld-live-map
npm run demo
```

Open <http://127.0.0.1:8787>.

## Connect a Palworld server

Enable the Palworld REST API and provide its credentials to this process. Keep the API bound to a trusted interface and never expose it directly to the public internet.

```bash
export PALWORLD_API_URL='http://127.0.0.1:8212/v1/api'
export PALWORLD_API_USERNAME='admin'
export PALWORLD_API_PASSWORD='replace-with-your-password'
export MAP_HOST='127.0.0.1'
export MAP_PORT='8787'
export MAP_ACCESS_MODE='local'
npm start
```

Alternatively, copy `.env.example` to `.env`, fill it locally, and run:

```bash
npm run start:env
```

`.env` files are ignored by Git.

### Access modes

| Value | Who can open the map |
| --- | --- |
| `local` | Only the same machine |
| `tailscale` | The same machine and Tailscale `100.64.0.0/10` peers |
| `all` | Any address that can reach the port |

When using `tailscale`, set `MAP_HOST=0.0.0.0` or the machine's Tailscale address.
Use `all` only behind an authenticated reverse proxy.

## Map images

This repository contains original placeholder SVGs, not Pocketpair game assets.
If you have a legally obtained map image, place it in `public/assets/` and update the two image paths at the top of `public/app.js`.

The coordinate bounds currently used by the UI are also defined at the top of `public/app.js`, so alternate maps can be calibrated without changing the server.

## Optional data

### Fast travel points

Replace `data/fast-travel.json` with an array:

```json
[
  { "id": "point-1", "name": "Fast Travel Point", "x": -320000, "y": 210000 }
]
```

### Bases

Copy `data/bases.example.json` to `data/bases.json`. The real file is ignored by Git because it can contain private server information.

## Stored data

Movement history is written to `runtime/map-history.json`. The entire `runtime/` payload is ignored by Git. Player identifiers are hashed before they are stored in browser-facing history.

REST credentials remain in the Node.js server process and are never sent to the browser.

## Security notes

- Do not commit `.env`, `data/bases.json`, or `runtime/map-history.json`.
- Do not expose the Palworld REST API directly to the internet.
- Prefer `MAP_ACCESS_MODE=tailscale` for private friend groups.
- Put authentication in front of the map before using `MAP_ACCESS_MODE=all`.

## Development

```bash
npm run check
npm run demo
```

## License and game assets

The source code and original placeholder artwork in this repository are MIT licensed.
Palworld and its game assets are property of their respective owners and are not distributed here. This project is unofficial and is not affiliated with Pocketpair.

---

## 한국어 요약

Node.js 22 이상에서 동작하는 독립형 팰월드 실시간 지도입니다. Discord 봇 기능은 포함하지 않습니다. `npm run demo`로 먼저 확인하고, 실제 서버 연결 시 Palworld REST API 주소와 인증 정보를 환경 변수로 넣어 실행하세요. 외부 공개보다는 `MAP_ACCESS_MODE=tailscale` 사용을 권장합니다.
