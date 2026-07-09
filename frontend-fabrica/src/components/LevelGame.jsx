import { useState } from 'react'
import { uiImages } from '../assets/images/gameAssets'
import { Feedback } from './Feedback'
import { PatternBoard } from './PatternBoard'
import { PatternPiece } from './PatternPiece'
import { validateSequence } from '../game/gameEngine'
import './GameScreens.css'

export function LevelGame({
  level,
  levelIndex,
  sequenceIndex,
  totalLevels,
  selectedItemId,
  feedbackState,
  onSelectItem,
  onFeedback,
  onContinue,
  onExit,
}) {
  const [placedItems, setPlacedItems] = useState({})
  const sequence = level.sequences[sequenceIndex]
  const optionCount = sequence.options.length
  const optionColumns =
    optionCount <= 3 ? optionCount : optionCount <= 4 ? 2 : optionCount <= 6 ? 3 : 4
  const optionImageSize =
    optionCount <= 3 ? '148px' : optionCount <= 4 ? '128px' : optionCount <= 6 ? '104px' : '78px'

  const difficultyIcon =
    levelIndex < 4 ? uiImages.iconoFacil : levelIndex < 8 ? uiImages.iconoMedio : uiImages.iconoPro

  const evaluateItem = (slotIndex, itemId) => {
    if (!itemId || feedbackState === 'success') {
      return
    }

    onSelectItem(itemId)
    setPlacedItems({ [slotIndex]: itemId })
    onFeedback(validateSequence(itemId, sequence) ? 'success' : 'error')
  }

  const handleDragStart = (event, itemId) => {
    event.dataTransfer.setData('itemId', itemId)
  }

  const handleTrySelected = () => {
    const targetIndex = sequence.slots.findIndex((slot) => slot === null)
    evaluateItem(targetIndex, selectedItemId)
  }

  const handleRetry = () => {
    setPlacedItems({})
    onFeedback('idle')
  }

  const handleContinue = () => {
    setPlacedItems({})
    onContinue()
  }

  return (
    <section className="level-screen">
      <button className="level-exit-button" type="button" onClick={onExit}>
        <img src={uiImages.botonSalir} alt="Salir" />
      </button>

      <section className="level-head">
        <div className="level-head__copy">
          <span>Nivel {levelIndex + 1} de {totalLevels}</span>
          <strong>{level.theme}</strong>
          <p>Secuencia {sequenceIndex + 1} de {level.sequences.length}</p>
        </div>
        <img className="level-head__difficulty" src={difficultyIcon} alt="Nivel de dificultad" />
        <div className="progress-dots">
          {level.sequences.map((item) => (
            <img
              key={item.id}
              src={
                level.sequences.findIndex((sequenceItem) => sequenceItem.id === item.id) <=
                sequenceIndex
                  ? uiImages.decoracionVistoCorrecto
                  : uiImages.decoracionSecuencia
              }
              alt=""
              className={
                level.sequences.findIndex((sequenceItem) => sequenceItem.id === item.id) <=
                sequenceIndex
                  ? 'is-active'
                  : ''
              }
            />
          ))}
        </div>
      </section>

      <section className="level-playfield">
        <section className="piece-tray" aria-label="piezas disponibles">
          <div className="piece-tray__heading">
            <h2>Selecciona la pieza</h2>
          </div>
          <div
            className="piece-tray__pieces"
            style={{
              '--option-count': optionCount,
              '--option-image-size': optionImageSize,
              gridTemplateColumns: `repeat(${optionColumns}, minmax(0, 1fr))`,
            }}
          >
            {sequence.options.map((item) => (
              <PatternPiece
                key={item.id}
                item={item}
                isSelected={selectedItemId === item.id}
                onSelect={onSelectItem}
                onDragStart={handleDragStart}
              />
            ))}
          </div>
          <button
            className="game-button game-button--primary"
            type="button"
            disabled={!selectedItemId || feedbackState === 'success'}
            onClick={handleTrySelected}
          >
            <img src={uiImages.botonProbar} alt="" />
          </button>
        </section>

        <PatternBoard
          slots={sequence.slots}
          placedItems={placedItems}
          feedbackState={feedbackState}
          onDropItem={evaluateItem}
        />
      </section>

      <Feedback
        feedbackState={feedbackState}
        message={
          feedbackState === 'success'
            ? 'La cinta avanza con energia.'
            : 'Mira que parte del patron se repite e intenta otra pieza.'
        }
        primaryLabel={feedbackState === 'success' ? 'Continuar' : 'Reintentar'}
        onPrimaryAction={feedbackState === 'success' ? handleContinue : handleRetry}
      />
    </section>
  )
}
