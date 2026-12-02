export function Status({ winner, isDraw, currentPlayer, gameMode, isComputerThinking }) {
  let message = '';
  let statusClass = 'status-next';

  if (winner) {
    const winnerLabel = gameMode === 'vs-computer'
      ? (winner === 'X' ? 'You win!' : 'Computer wins!')
      : `Winner: ${winner}`;
    message = winnerLabel;
    statusClass = winner === 'X' ? 'status-x-wins' : 'status-o-wins';
  } else if (isDraw) {
    message = "It's a Draw!";
    statusClass = 'status-draw';
  } else if (isComputerThinking) {
    message = 'Computer is thinking...';
    statusClass = 'status-thinking';
  } else {
    const playerLabel = gameMode === 'vs-computer'
      ? (currentPlayer === 'X' ? 'Your turn (X)' : 'Computer (O)')
      : `Next Player: ${currentPlayer}`;
    message = playerLabel;
    statusClass = currentPlayer === 'X' ? 'status-player-x' : 'status-player-o';
  }

  return (
    <div className={`status-banner ${statusClass}`}>
      <span className="status-text">{message}</span>
    </div>
  );
}
