import { patternItems } from '../game/patterns'
import { PatternSlot } from './PatternSlot'
import './PatternBoard.css'

export function PatternBoard({
  slots,
  placedItems = {},
  feedbackState = 'idle',
  onDropItem,
}) {
  return (
    <section className="pattern-board" aria-labelledby="pattern-title">
      <div className="conveyor-belt" aria-label="cinta transportadora">
        <div
          className="conveyor-belt__track"
          style={{ '--slot-count': slots.length }}
        >
          {slots.map((itemId, index) => {
            const isTarget = itemId === null
            const displayedItemId = isTarget ? placedItems[index] : itemId

            return (
              <PatternSlot
                key={`pattern-slot-${index}`}
                item={patternItems[displayedItemId]}
                slotIndex={index}
                isTarget={isTarget}
                feedbackState={isTarget ? feedbackState : 'idle'}
                onDropItem={onDropItem}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
