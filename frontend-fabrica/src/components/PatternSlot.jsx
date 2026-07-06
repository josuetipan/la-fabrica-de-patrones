import { patternImages } from '../assets/images/gameAssets'
import { PatternPiece } from './PatternPiece'
import './PatternSlot.css'

export function PatternSlot({
  item,
  slotIndex,
  isTarget = false,
  feedbackState = 'idle',
  onDropItem,
}) {
  const handleDragOver = (event) => {
    if (isTarget) {
      event.preventDefault()
    }
  }

  const handleDrop = (event) => {
    if (!isTarget) {
      return
    }

    event.preventDefault()
    onDropItem?.(slotIndex, event.dataTransfer.getData('itemId'))
  }

  return (
    <div
      className={[
        'pattern-slot',
        isTarget ? 'pattern-slot--target' : '',
        isTarget && feedbackState !== 'idle'
          ? `pattern-slot--${feedbackState}`
          : '',
      ].join(' ')}
      aria-label={isTarget ? 'espacio vacio del patron' : item?.label}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {item ? (
        <PatternPiece item={item} isGhost />
      ) : (
        <img
          className="pattern-slot__empty-image"
          src={patternImages.incognito}
          alt=""
        />
      )}
    </div>
  )
}
