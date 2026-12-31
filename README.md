# Magical Athlete: Shaw Edition — Prototype 0.3

A React + Vite browser prototype for a private friends-group board-game adaptation.

## Included in this milestone
- Shaw Studios cartoon-style title screen.
- Local pass-and-play setup for 2–6 players.
- Selectable sample racer roster based on names visible in the user's reference photos.
- Quick rotating draft flow (two racers per player for prototype testing).
- A 30-space Mild Mile-inspired track layout, clockwise movement, dice rolls, standings, and race log.

## Important limitations
This is **not online multiplayer yet**. Room creation, remote synchronization, accounts, server persistence, the complete official draft, exact official track-space rules, character powers, Wild Wilds, and the full four-race championship are not implemented. Character names are sample roster entries; their powers are intentionally not invented. The board is a stylized prototype interpretation and must be checked against the physical board/rulebook before claiming exact fidelity.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy
The existing GitHub Actions workflow deploys the root Vite project to GitHub Pages on pushes to `main`. For a custom domain, configure GitHub Pages custom domain and DNS separately after the project is stable.
