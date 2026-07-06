import { useState } from 'react'
import { uiImages } from '../assets/images/gameAssets'
import { Feedback } from './Feedback'
import { PatternBoard } from './PatternBoard'
import { PatternPiece } from './PatternPiece'
import { checkAnswer } from '../game/validation'
import './GameScreens.css'

const getOptionLayout = (optionCount) => ({
  columns:
    optionCount <= 3 ? optionCount : optionCount <= 4 ? 2 : optionCount <= 6 ? 3 : 4,
  imageSize:
    optionCount <= 3 ? '148px' : optionCount <= 4 ? '128px' : optionCount <= 6 ? '104px' : '78px',
})

export function PatternGuess({
  guessPattern,
  guessIndex,
  totalGuesses,
  selectedItemId,
  feedbackState,
  onSelectItem,
  onFeedback,
  onFinish,
  onExit,
}) {
  const [placedItems, setPlacedItems] = useState({})
  const optionLayout = getOptionLayout(guessPattern.options.length)

  const evaluateItem = (slotIndex, itemId) => {
    const answer = guessPattern.answers.find((item) => item.index === slotIndex)

    if (!answer || !itemId || feedbackState === 'success') {
      return
    }

    onSelectItem(itemId)
    const isCorrect = checkAnswer(itemId, answer.expectedItemId)

    if (!isCorrect) {
      onFeedback('error')
      return
    }

    const nextPlacedItems = { ...placedItems, [slotIndex]: itemId }
    setPlacedItems(nextPlacedItems)

    const allAnswered = guessPattern.answers.every(
      (target) => nextPlacedItems[target.index] === target.expectedItemId,
    )

    onFeedback(allAnswered ? 'success' : 'idle')
  }

  const handleDragStart = (event, itemId) => {
    event.dataTransfer.setData('itemId', itemId)
  }

  const handleTrySelected = () => {
    const nextTarget = guessPattern.answers.find(
      (answer) => placedItems[answer.index] !== answer.expectedItemId,
    )

    if (nextTarget) {
      evaluateItem(nextTarget.index, selectedItemId)
    }
  }

  const handleRetry = () => {
    setPlacedItems((current) => {
      const nextPlacedItems = { ...current }

      guessPattern.answers.forEach((answer) => {
        if (nextPlacedItems[answer.index] !== answer.expectedItemId) {
          delete nextPlacedItems[answer.index]
        }
      })

      return nextPlacedItems
    })
    onFeedback('idle')
  }

  return (
    <section className="level-screen guess-game-screen">
      <button className="level-exit-button" type="button" onClick={onExit}>
        <img src={uiImages.botonSalir} alt="Salir" />
      </button>

      <section className="level-head">
        <div className="level-head__copy">
          <span>Modo B</span>
          <strong>Adivina el patron</strong>
          <p>
            Secuencia {guessIndex + 1} de {totalGuesses}
          </p>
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
              '--option-count': guessPattern.options.length,
              '--option-image-size': optionLayout.imageSize,
              gridTemplateColumns: `repeat(${optionLayout.columns}, minmax(0, 1fr))`,
            }}
          >
            {guessPattern.options.map((item) => (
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
            disabled={!selectedItemId}
            onClick={handleTrySelected}
          >
            <img src={uiImages.botonProbar} alt="Probar pieza" />
          </button>
        </section>

        <PatternBoard
          slots={guessPattern.slots}
          placedItems={placedItems}
          feedbackState={feedbackState}
          onDropItem={evaluateItem}
        />
      </section>

      <Feedback
        feedbackState={feedbackState}
        message={
          feedbackState === 'success'
            ? 'Resolviste el patron que construiste.'
            : 'Ese espacio necesita otra pieza. Puedes seguir probando.'
        }
        primaryLabel={
          feedbackState === 'success' && guessIndex < totalGuesses - 1
            ? 'Siguiente'
            : feedbackState === 'success'
              ? 'Volver al menu'
              : 'Seguir'
        }
        onPrimaryAction={feedbackState === 'success' ? onFinish : handleRetry}
      />
    </section>
  )
}
