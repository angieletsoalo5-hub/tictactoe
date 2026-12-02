# Tic Tac Toe — React + Vite

A clean, responsive TicTacToe game built with React and `useReducer` for state management.

## Features

- **Core Gameplay** — 3×3 board, alternating X/O, win/draw detection
- **Scoreboard** — Tracks X wins, O wins, and Draws across rounds
- **Undo Move** — Reverts last move (or both moves in vs Computer mode)
- **Play vs Computer** — Easy AI that picks a random empty cell
- **Responsive UI** — Works on mobile and desktop with hover effects and animations

## State Management

All game state is managed by a single `useReducer` hook (`src/hooks/useGame.js`) with five clean actions:

| Action         | Description                          |
| -------------- | ------------------------------------ |
| `MAKE_MOVE`    | Places X or O on a cell              |
| `RESET`        | Clears the board, keeps scores       |
| `UNDO`         | Reverts the last move                |
| `UPDATE_SCORE` | Increments winner/draw counter       |
| `SET_MODE`     | Switches between 2-player & vs CPU   |

Action constants are exported from `src/lib/constants.js`.

## Project Structure

```
src/
├── App.jsx                # Main app — wires components together
├── main.jsx               # Entry point
├── styles.css             # All styling (plain CSS, no frameworks)
├── lib/
│   └── constants.js       # Action type constants
├── hooks/
│   └── useGame.js         # useReducer + game logic + AI
└── components/
    ├── Board.jsx           # 3×3 grid
    ├── Cell.jsx            # Individual square
    ├── Status.jsx          # "Next Player" / "Winner" / "Draw" banner
    ├── Scoreboard.jsx      # Score tracker
    └── Controls.jsx        # Restart, Undo, Mode toggle
```

## Run Locally

```bash
npm install
npm run dev
```

## Deploy to Netlify

1. Push to GitHub
2. Connect the repo on [app.netlify.com](https://app.netlify.com)
3. Build command: `npm run build` | Publish directory: `dist`
4. Done!

## Tech Stack

- React 19 + Vite 6
- Plain CSS (no Tailwind)
- lucide-react (icons)
- Zero external state libraries
