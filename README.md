# Magical Athlete: Shaw Edition — Prototype 0.4

A React + Vite browser prototype for a private friends-group board-game adaptation.

## Version 0.4 updates
- Animated die roll with a tumble/landing state.
- Racer standees on the board, with character icon and label.
- Space-by-space movement animation after a roll.
- Clearer turn feedback and movement locking while animations play.
- Preserves the v0.3 local pass-and-play flow and GitHub Pages deployment workflow.

## Existing prototype scope
- Local pass-and-play setup for 2–6 players.
- Sample racer roster, draft flow, 30-space Mild Mile-inspired track, standings, and race log.

## Important limitations
This is **not online multiplayer yet**. Room creation, remote synchronization, accounts, server persistence, the complete official draft, exact official track-space rules, character powers, Wild Wilds, and the full four-race championship are not implemented. Character names are sample roster entries; their powers are intentionally not invented. The board remains a stylized prototype interpretation and should be checked against the physical board/rulebook before claiming exact fidelity.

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
The existing GitHub Actions workflow deploys the root Vite project to GitHub Pages on pushes to `main`. Configure the GitHub Pages custom domain and DNS separately.
