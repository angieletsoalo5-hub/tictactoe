import { useGame } from './hooks/useGame';
import { Board } from './components/Board';
import { Status } from './components/Status';
import { Scoreboard } from './components/Scoreboard';
import { Controls } from './components/Controls';

export default function App() {
  const { state, makeMove, reset, undo, setMode } = useGame();

  const isComputerThinking =
    state.gameMode === 'vs-computer' &&
    state.currentPlayer === 'O' &&
    !state.winner &&
    !state.isDraw;

  const boardDisabled = isComputerThinking || !!state.winner || state.isDraw;

  const canUndo =
    state.moveHistory.length > 0 &&
    !state.winner &&
    !state.isDraw &&
    !isComputerThinking;

  return (
    <main className="app-wrapper">
      <div className="game-container">
        <header className="game-header">
          <h1 className="game-title">Tic Tac Toe</h1>
          <p className="game-subtitle">Classic strategy game for two players</p>
        </header>

        <Scoreboard scores={state.scores} gameMode={state.gameMode} />

        <Status
          winner={state.winner}
          isDraw={state.isDraw}
          currentPlayer={state.currentPlayer}
          gameMode={state.gameMode}
          isComputerThinking={isComputerThinking}
        />

        <Board
          board={state.board}
          winningCells={state.winningCells}
          onCellClick={makeMove}
          disabled={boardDisabled}
        />

        <Controls
          onReset={reset}
          onUndo={undo}
          onModeChange={setMode}
          gameMode={state.gameMode}
          canUndo={canUndo}
        />
      </div>
    </main>
  );
}
