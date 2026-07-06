import { uiImages } from '../assets/images/gameAssets'
import { PatternPiece } from './PatternPiece'
import { allPieces, patternItems } from '../game/patterns'
import './GameScreens.css'

const getOptionLayout = (optionCount) => ({
  columns:
    optionCount <= 3 ? optionCount : optionCount <= 4 ? 2 : optionCount <= 6 ? 3 : 4,
  imageSize:
    optionCount <= 3 ? '148px' : optionCount <= 4 ? '128px' : optionCount <= 6 ? '104px' : '78px',
})

export function PatternBuilder({
  builderPattern,
  savedPatternsCount,
  minPatterns,
  selectedItemId,
  onSelectItem,
  onAddItem,
  onRemoveLast,
  onSave,
  onBack,
}) {
  const pieces = allPieces
  const canSave = builderPattern.length >= 4
  const optionLayout = getOptionLayout(pieces.length)
  const builderSlots = builderPattern.length > 0 ? builderPattern : [null, null, null, null]
  const nextPatternNumber = Math.min(savedPatternsCount + 1, minPatterns)

  const handleDragStart = (event, itemId) => {
    event.dataTransfer.setData('itemId', itemId)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    onAddItem(event.dataTransfer.getData('itemId'))
  }

  return (
    <section className="level-screen builder-game-screen">
      <button className="level-exit-button" type="button" onClick={onBack}>
        <img src={uiImages.botonSalir} alt="Salir" />
      </button>

      <section className="level-head">
        <div className="level-head__copy">
          <span>Modo B</span>
          <strong>Crea tu secuencia</strong>
          <p>
            Secuencia {nextPatternNumber} de {minPatterns} - {builderPattern.length} de 8 piezas
          </p>
        </div>
      </section>

      <section className="level-playfield">
        <section className="piece-tray" aria-label="piezas disponibles">
          <div className="piece-tray__heading">
            <h2>Selecciona piezas</h2>
          </div>
          <div
            className="piece-tray__pieces"
            style={{
              '--option-count': pieces.length,
              '--option-image-size': optionLayout.imageSize,
              gridTemplateColumns: `repeat(${optionLayout.columns}, minmax(0, 1fr))`,
            }}
          >
            {pieces.map((item) => (
              <PatternPiece
                key={item.id}
                item={item}
                isSelected={selectedItemId === item.id}
                onSelect={(itemId) => {
                  onSelectItem(itemId)
                  onAddItem(itemId)
                }}
                onDragStart={handleDragStart}
              />
            ))}
          </div>
          <div className="piece-tray__actions">
            <button className="game-button game-button--primary" type="button" onClick={onRemoveLast}>
              <img src={uiImages.botonRemover} alt="Borrar ultima" />
            </button>
            <button
              className="game-button game-button--primary"
              type="button"
              disabled={!canSave}
              onClick={onSave}
            >
              <img src={uiImages.botonCrearPatron} alt="Crear patron" />
            </button>
          </div>
        </section>

        <section
          className="builder-board"
          aria-label="zona para construir patron"
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <div
            className="builder-board__track"
            style={{ '--builder-count': builderSlots.length }}
          >
            {builderSlots.map((itemId, index) => (
              <div
                className={`builder-board__slot ${itemId ? '' : 'builder-board__slot--empty'}`}
                key={`builder-slot-${itemId ?? 'empty'}-${index}`}
              >
                {itemId ? (
                  <PatternPiece item={patternItems[itemId]} isGhost />
                ) : (
                  <span>?</span>
                )}
              </div>
            ))}
          </div>
        </section>
      </section>

      <div className="builder-progress">
        {Array.from({ length: minPatterns }, (_, index) => (
          <span
            className={index < savedPatternsCount ? 'is-complete' : ''}
            key={`custom-pattern-progress-${index}`}
          />
        ))}
      </div>
    </section>
  )
}
