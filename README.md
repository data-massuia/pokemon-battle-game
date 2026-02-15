# Pokemon Battle

A turn-based Pokemon battle simulator powered by the PokeAPI. Real Pokemon, real stats, real sprites — random matchups every game.

**[Play the game live](https://data-massuia.github.io/pokemon-battle-game/)**

![Screenshot](screenshot.png)

## How to Play

1. Two random Pokemon are fetched from the PokeAPI
2. Choose one of your 4 moves to attack
3. Damage is calculated from real Attack/Defense stats
4. The enemy attacks back automatically
5. Knock the enemy's HP to 0 to win
6. Click "New Battle" for a fresh matchup

## Tech Stack

- **React 19** — component-based UI
- **Tailwind CSS 4** — utility-first styling
- **PokeAPI** — free REST API for Pokemon data
- **Vite** — build tool

## Project Structure

```
src/
├── App.jsx                ← Battle logic + state management
├── api/
│   └── pokeapi.js         ← API fetch functions (async/await)
└── components/
    ├── PokemonCard.jsx    ← Sprite, stats, health bar
    ├── MoveButtons.jsx    ← Attack move selection
    └── BattleLog.jsx      ← Turn-by-turn messages
```

## What I Learned

- **`fetch` + `async/await`** — making HTTP requests to external APIs
- **REST APIs** — understanding URLs, JSON responses, and data extraction
- **`Promise.all`** — running multiple API requests in parallel for speed
- **`try/catch`** — gracefully handling network errors and API failures
- **Loading/Error/Success pattern** — the three states every data-fetching component needs
- **Named exports vs default exports** — organizing utility functions vs components
- **Separation of concerns** — keeping API logic in a dedicated file, separate from UI

## Run Locally

```bash
npm install
npm run dev
```

## Project 6 of 12

This is the sixth project in my [Vibe Coding Game Dev Course](https://github.com/data-massuia) — learning to code by building games with AI assistance.
