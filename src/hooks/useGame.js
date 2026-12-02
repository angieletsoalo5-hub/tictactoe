import { useReducer, useCallback, useEffect, useRef } from 'react';
import { MAKE_MOVE, RESET, UNDO, UPDATE_SCORE, SET_MODE } from '../lib/constants';

// Winning line combinations
const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],             // diagonals
];

function checkWinner(board) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], winningCells: line };
    }
  }
  return { winner: null, winningCells: [] };
}

function checkDraw(board, winner) {
  if (winner) return false;
  return board.every((cell) => cell !== null);
}

const initialState = {
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  isDraw: false,
  winningCells: [],
  moveHistory: [],
  scores: { X: 0, O: 0, draws: 0 },
  gameMode: '2-player',
};

function gameReducer(state, action) {
  switch (action.type) {
    case MAKE_MOVE: {
      const { index } = action.payload;
      // Can't move on a filled cell or after game ends
      if (state.board[index] !== null || state.winner || state.isDraw) {
        return state;
      }
      const newBoard = [...state.board];
      newBoard[index] = state.currentPlayer;
      const { winner, winningCells } = checkWinner(newBoard);
      const isDraw = checkDraw(newBoard, winner);
      return {
        ...state,
        board: newBoard,
        currentPlayer: state.currentPlayer === 'X' ? 'O' : 'X',
        winner,
        isDraw,
        winningCells,
        moveHistory: [...state.moveHistory, index],
      };
    }

    case RESET: {
      return {
        ...state,
        board: Array(9).fill(null),
        currentPlayer: 'X',
        winner: null,
        isDraw: false,
        winningCells: [],
        moveHistory: [],
      };
    }

    case UNDO: {
      if (state.moveHistory.length === 0 || state.winner || state.isDraw) {
        return state;
      }
      let stepsToUndo = 1;
      // In vs-computer mode, undo both the computer's and human's move
      if (state.gameMode === 'vs-computer' && state.moveHistory.length >= 2) {
        stepsToUndo = 2;
      }
      const newHistory = state.moveHistory.slice(0, -stepsToUndo);
      // Replay from scratch
      const newBoard = Array(9).fill(null);
      let player = 'X';
      for (const idx of newHistory) {
        newBoard[idx] = player;
        player = player === 'X' ? 'O' : 'X';
      }
      return {
        ...state,
        board: newBoard,
        currentPlayer: player,
        winner: null,
        isDraw: false,
        winningCells: [],
        moveHistory: newHistory,
      };
    }

    case UPDATE_SCORE: {
      const { result } = action.payload;
      const newScores = { ...state.scores };
      if (result === 'X') newScores.X += 1;
      else if (result === 'O') newScores.O += 1;
      else newScores.draws += 1;
      return { ...state, scores: newScores };
    }

    case SET_MODE: {
      const { mode } = action.payload;
      return {
        ...initialState,
        gameMode: mode,
      };
    }

    default:
      return state;
  }
}

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const scoreUpdatedRef = useRef(false);

  // Auto-update score when game ends
  useEffect(() => {
    if ((state.winner || state.isDraw) && !scoreUpdatedRef.current) {
      scoreUpdatedRef.current = true;
      if (state.winner) {
        dispatch({ type: UPDATE_SCORE, payload: { result: state.winner } });
      } else {
        dispatch({ type: UPDATE_SCORE, payload: { result: 'draw' } });
      }
    }
  }, [state.winner, state.isDraw]);

  // Reset the ref when game resets
  useEffect(() => {
    if (!state.winner && !state.isDraw && state.moveHistory.length === 0) {
      scoreUpdatedRef.current = false;
    }
  }, [state.winner, state.isDraw, state.moveHistory.length]);

  // Computer AI — random empty cell with 500ms delay
  useEffect(() => {
    if (
      state.gameMode === 'vs-computer' &&
      state.currentPlayer === 'O' &&
      !state.winner &&
      !state.isDraw
    ) {
      const timer = setTimeout(() => {
        const emptyCells = state.board
          .map((val, idx) => (val === null ? idx : -1))
          .filter((idx) => idx !== -1);
        if (emptyCells.length > 0) {
          const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
          dispatch({ type: MAKE_MOVE, payload: { index: randomIndex } });
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [state.gameMode, state.currentPlayer, state.winner, state.isDraw, state.board]);

  const makeMove = useCallback((index) => {
    dispatch({ type: MAKE_MOVE, payload: { index } });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: RESET });
  }, []);

  const undo = useCallback(() => {
    dispatch({ type: UNDO });
  }, []);

  const setMode = useCallback((mode) => {
    dispatch({ type: SET_MODE, payload: { mode } });
  }, []);

  return { state, makeMove, reset, undo, setMode };
}
