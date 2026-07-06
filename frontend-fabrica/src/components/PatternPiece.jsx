import './PatternPiece.css'

export function PatternPiece({
  item,
  isSelected = false,
  isGhost = false,
  onSelect,
  onDragStart,
}) {
  if (!item) {
    return null
  }

  return (
    <button
      className={[
        'pattern-piece',
        item.color ? `pattern-piece--${item.color}` : '',
        item.shape ? `pattern-piece--${item.shape}` : '',
        item.kind === 'number' ? 'pattern-piece--number' : '',
        isSelected ? 'pattern-piece--selected' : '',
        isGhost ? 'pattern-piece--ghost' : '',
      ].join(' ')}
      type="button"
      draggable={!isGhost}
      aria-label={item.label}
      onClick={() => onSelect?.(item.id)}
      onDragStart={(event) => onDragStart?.(event, item.id)}
      >
      <img className="pattern-piece__image" src={item.image} alt="" />
    </button>
  )
}
