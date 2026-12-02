export function Cell({ value, index, onClick, isWinning, disabled }) {
  const isEmpty = value === null;
  const isClickable = isEmpty && !disabled;

  return (
    <button
      className={`
        cell
        ${isWinning ? 'cell-winning' : ''}
        ${isEmpty && !disabled ? 'cell-empty' : ''}
        ${value === 'X' ? 'cell-x' : ''}
        ${value === 'O' ? 'cell-o' : ''}
      `}
      onClick={() => isClickable && onClick(index)}
      disabled={!isClickable}
      aria-label={`Cell ${index + 1}${value ? `, ${value}` : ', empty'}`}
    >
      {value && (
        <span className="cell-value">
          {value}
        </span>
      )}
    </button>
  );
}
