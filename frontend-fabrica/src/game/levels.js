import { allPieces, numberPieces, shapePieces } from './patterns'

const LEVEL_COUNT = 12
const SEQUENCES_PER_LEVEL = 5

const randomItem = (items) => items[Math.floor(Math.random() * items.length)]

const shuffle = (items) =>
  [...items].sort(() => Math.random() - 0.5)

const getUniqueIds = (items) => [...new Set(items.map((item) => item.id))]

const getLevelConfig = (levelIndex) => {
  if (levelIndex < 4) {
    return {
      theme: 'Figuras y colores',
      mode: 'shapes',
      pieces: shapePieces,
      motifSize: levelIndex < 2 ? 2 : 3,
      visibleLength: levelIndex < 2 ? 5 : 6,
    }
  }

  if (levelIndex < 8) {
    return {
      theme: 'Numeros y ciclos',
      mode: 'numbers',
      pieces: numberPieces,
      motifSize: levelIndex < 6 ? 2 : 3,
      visibleLength: levelIndex < 6 ? 6 : 7,
    }
  }

  return {
    theme: 'Patrones mezclados',
    mode: 'mixed',
    pieces: allPieces,
    motifSize: levelIndex < 10 ? 3 : 4,
    visibleLength: levelIndex < 10 ? 7 : 8,
  }
}

const createMotif = (config) => {
  const { mode, pieces, motifSize } = config

  if (mode === 'mixed') {
    const requiredPieces = [randomItem(shapePieces).id, randomItem(numberPieces).id]
    const remainingPieces = shuffle(
      pieces.filter((piece) => !requiredPieces.includes(piece.id)),
    )
      .slice(0, motifSize - requiredPieces.length)
      .map((piece) => piece.id)

    return shuffle([...requiredPieces, ...remainingPieces])
  }

  const shuffledPieces = shuffle(pieces)
  const motif = shuffledPieces.slice(0, motifSize).map((piece) => piece.id)

  while (motif.length < motifSize) {
    const nextPieceId = randomItem(pieces).id

    if (motif[motif.length - 1] !== nextPieceId) {
      motif.push(nextPieceId)
    }
  }

  return motif
}

const buildFullPattern = (motif, length) =>
  Array.from({ length }, (_, index) => motif[index % motif.length])

const getHiddenIndex = (length, motifSize) => {
  const minIndex = motifSize
  const maxIndex = length - 1

  return Math.floor(Math.random() * (maxIndex - minIndex + 1)) + minIndex
}

const createOptions = (pieces, expectedItemId, extraCount) => {
  const expectedPiece = pieces.find((piece) => piece.id === expectedItemId)
  const distractors = shuffle(pieces.filter((piece) => piece.id !== expectedItemId))
    .slice(0, extraCount)

  return shuffle([expectedPiece, ...distractors].filter(Boolean))
}

const createSequence = (levelIndex, sequenceIndex) => {
  const config = getLevelConfig(levelIndex)
  const motif = createMotif(config)
  const fullPattern = buildFullPattern(motif, config.visibleLength)
  const hiddenIndex = getHiddenIndex(config.visibleLength, config.motifSize)
  const expectedItemId = fullPattern[hiddenIndex]
  const slots = fullPattern.map((itemId, index) =>
    index === hiddenIndex ? null : itemId,
  )
  const optionCount = levelIndex < 4 ? 4 : levelIndex < 8 ? 4 : 6

  return {
    id: `level-${levelIndex + 1}-sequence-${sequenceIndex + 1}-${Date.now()}-${Math.random()}`,
    instruction: '',
    slots,
    expectedItemId,
    options: createOptions(config.pieces, expectedItemId, optionCount - 1),
    motif: getUniqueIds(motif),
  }
}

export const createRandomLevels = () =>
  Array.from({ length: LEVEL_COUNT }, (_, levelIndex) => {
    const config = getLevelConfig(levelIndex)

    return {
      id: `level-${levelIndex + 1}`,
      number: levelIndex + 1,
      title: `Nivel ${levelIndex + 1}`,
      theme: config.theme,
      sequences: Array.from({ length: SEQUENCES_PER_LEVEL }, (_, sequenceIndex) =>
        createSequence(levelIndex, sequenceIndex),
      ),
    }
  })

export const levels = createRandomLevels()
