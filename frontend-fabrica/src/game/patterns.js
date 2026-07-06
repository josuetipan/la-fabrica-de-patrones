import { patternImages } from '../assets/images/gameAssets'

export const patternItems = {
  'circle-red': {
    id: 'circle-red',
    kind: 'shape',
    color: 'red',
    shape: 'circle',
    label: 'circulo rojo',
    image: patternImages.redCircle,
  },
  'square-blue': {
    id: 'square-blue',
    kind: 'shape',
    color: 'blue',
    shape: 'square',
    label: 'cuadrado azul',
    image: patternImages.blueSquare,
  },
  'triangle-yellow': {
    id: 'triangle-yellow',
    kind: 'shape',
    color: 'yellow',
    shape: 'triangle',
    label: 'triangulo amarillo',
    image: patternImages.yellowTriangle,
  },
  'star-green': {
    id: 'star-green',
    kind: 'shape',
    color: 'green',
    shape: 'star',
    label: 'estrella verde',
    image: patternImages.greenStar,
  },
  'one': {
    id: 'one',
    kind: 'number',
    value: '1',
    label: 'numero uno',
    image: patternImages[1],
  },
  'two': {
    id: 'two',
    kind: 'number',
    value: '2',
    label: 'numero dos',
    image: patternImages[2],
  },
  'three': {
    id: 'three',
    kind: 'number',
    value: '3',
    label: 'numero tres',
    image: patternImages[3],
  },
  'four': {
    id: 'four',
    kind: 'number',
    value: '4',
    label: 'numero cuatro',
    image: patternImages[4],
  },
}

export const shapePieces = [
  patternItems['circle-red'],
  patternItems['square-blue'],
  patternItems['triangle-yellow'],
  patternItems['star-green'],
]

export const numberPieces = [
  patternItems.one,
  patternItems.two,
  patternItems.three,
  patternItems.four,
]

export const allPieces = [...shapePieces, ...numberPieces]
