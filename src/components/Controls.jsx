import { RotateCcw, Undo2, Users, Monitor } from 'lucide-react';

export function Controls({ onReset, onUndo, onModeChange, gameMode, canUndo }) {
  return (
    <div className="controls">
      <div className="mode-toggle">
        <button
          className={`mode-btn ${gameMode === '2-player' ? 'mode-active' : ''}`}
          onClick={() => onModeChange('2-player')}
          aria-label="Two player mode"
        >
          <Users size={16} />
          <span>2 Players</span>
        </button>
        <button
          className={`mode-btn ${gameMode === 'vs-computer' ? 'mode-active' : ''}`}
          onClick={() => onModeChange('vs-computer')}
          aria-label="Versus computer mode"
        >
          <Monitor size={16} />
          <span>vs Computer</span>
        </button>
      </div>

      <div className="action-buttons">
        <button
          className="action-btn undo-btn"
          onClick={onUndo}
          disabled={!canUndo}
          aria-label="Undo last move"
        >
          <Undo2 size={16} />
          <span>Undo</span>
        </button>
        <button
          className="action-btn restart-btn"
          onClick={onReset}
          aria-label="Restart game"
        >
          <RotateCcw size={16} />
          <span>Restart</span>
        </button>
      </div>
    </div>
  );
}
