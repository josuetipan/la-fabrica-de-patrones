import { allPieces, numberPieces, shapePieces } from './patterns'
import { checkAnswer } from './validation'

export function getCharacterMood(feedbackState, selectedItemId) {
  if (feedbackState === 'success') {
    return 'success'
  }

  if (feedbackState === 'error') {
    return 'error'
  }

  if (selectedItemId) {
    return 'thinking'
  }

  return 'idle'
}

export function validateSequence(selectedItemId, sequence) {
  return checkAnswer(selectedItemId, sequence.expectedItemId)
}

export function getNextGamePosition(levelIndex, sequenceIndex, levels) {
  const isLastSequence = sequenceIndex === levels[levelIndex].sequences.length - 1
  const isLastLevel = levelIndex === levels.length - 1

  if (isLastSequence && isLastLevel) {
    return { screen: 'final', levelIndex, sequenceIndex }
  }

  if (isLastSequence) {
    return { screen: 'game', levelIndex: levelIndex + 1, sequenceIndex: 0 }
  }

  return { screen: 'game', levelIndex, sequenceIndex: sequenceIndex + 1 }
}

export function getBuilderPieces(patternType) {
  return patternType === 'numbers' ? numberPieces : shapePieces
}

export function savePattern(builderPattern) {
  return builderPattern.filter(Boolean)
}

export function generateGuessPattern(savedPattern) {
  const hiddenIndex = Math.floor(Math.random() * savedPattern.length)

  return {
    slots: savedPattern.map((itemId, index) =>
      index === hiddenIndex ? null : itemId,
    ),
    answers: [
      {
        index: hiddenIndex,
        expectedItemId: savedPattern[hiddenIndex],
      },
    ],
    options: allPieces,
  }
}
