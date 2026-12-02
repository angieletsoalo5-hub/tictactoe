import { Trophy, Minus, User, Monitor } from 'lucide-react';

export function Scoreboard({ scores, gameMode }) {
  const xLabel = gameMode === 'vs-computer' ? 'You (X)' : 'Player X';
  const oLabel = gameMode === 'vs-computer' ? 'Computer (O)' : 'Player O';

  return (
    <div className="scoreboard">
      <div className="score-item score-x">
        <div className="score-icon">
          {gameMode === 'vs-computer' ? <User size={18} /> : <Trophy size={18} />}
        </div>
        <span className="score-label">{xLabel}</span>
        <span className="score-value">{scores.X}</span>
      </div>

      <div className="score-item score-draw">
        <div className="score-icon">
          <Minus size={18} />
        </div>
        <span className="score-label">Draws</span>
        <span className="score-value">{scores.draws}</span>
      </div>

      <div className="score-item score-o">
        <div className="score-icon">
          {gameMode === 'vs-computer' ? <Monitor size={18} /> : <Trophy size={18} />}
        </div>
        <span className="score-label">{oLabel}</span>
        <span className="score-value">{scores.O}</span>
      </div>
    </div>
  );
}
