import { Cell } from './Cell';

export function Board({ board, winningCells, onCellClick, disabled }) {
  return (
    <div className="board-grid">
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          index={index}
          onClick={onCellClick}
          isWinning={winningCells.includes(index)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
