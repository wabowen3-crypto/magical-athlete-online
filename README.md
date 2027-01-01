# Magical Athlete — Shaw Edition (v0.6)

This is an in-progress rules and presentation upgrade to the local browser prototype.

## Included in v0.6
- The 36-character roster and the ability text transcribed from the supplied reference screenshots.
- The board's finish marker is placed at the final track space (space 30).
- Standee-style racer tokens and animated step-by-step movement retained.
- Initial ability-engine support for Alchemist, Blimp, Hare, Gunk, Coach, Rocket Scientist, Legs, Sisyphus, Stickler, Leaptad, Centaur, M.O.U.T.H., Baba Yaga, Banana, and Huge Baby.
- Tripping is represented as a `skipNext` status; the affected racer loses their next move without rolling.

## Important limitations
This version is **not yet online multiplayer**. The existing app is still a local pass-and-play prototype. A join code that works across devices requires a configured realtime backend and server-authoritative turn handling. Do not publish it as an online game yet.

Several abilities are displayed verbatim but still need full interactive resolution (including player choices, timing windows, reactive triggers, prediction inputs, and ability-to-ability chains). Those are not silently treated as implemented. See `MULTIPLAYER_SETUP.md` for the next infrastructure step.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```


## Visual update (v0.6)
- Added 36 character portrait crops sourced from the supplied character-card screenshots.
- Reworked draft roster cards to use the original character art and ability text.
- Reworked race standees and current-racer panel to show portrait artwork instead of emoji.
- Added hover, depth, shadow, and dimensional card treatments.
- Artwork is cropped from screenshots, so standalone high-resolution character art would improve edge quality and figure detail further.
