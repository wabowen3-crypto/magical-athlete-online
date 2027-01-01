# Magical Athlete: Shaw Edition — v1.0 rules-engine playtest

## Run

```bash
npm install
npm run dev
```

Open the local Vite URL. This is **local pass-and-play**, not network multiplayer.

## Automated tests

```bash
node --test src/engine.test.js
```

The 36 character cards and artwork are retained. `src/engine.js` now handles movement and many abilities through a testable deterministic turn resolver. Optional abilities are presented with browser prompts/confirmations. The draft is four racers per player; each racer is used in one of four races.

## Known gaps — do not treat this as an official-rules-complete build

- Wild Wilds special-space placements are provisional, not traced to the actual board.
- Trophy and rosette scoring is provisional (3/1 plus chips); verify against rulebook.
- Some character powers have incomplete timing or edge-case interactions (particularly Skipper, Duelist, Copycat, Twin, Egg, Suckerfish, Scoocher, Mastermind, and chained triggers). The 36 card texts are present, but that does **not** mean all 36 are rulebook-accurate.
- No online lobby, Supabase integration, or remote synchronization.
- The code has passed Node engine tests and JSX transpilation syntax checking. A production Vite build/browser run was not possible in this environment because npm registry access failed.

The project includes `src/engine.test.js` with deterministic regression tests for core movement and ability interactions.
