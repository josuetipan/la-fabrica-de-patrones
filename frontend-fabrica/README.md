# La Fabrica de Patrones

Juego educativo 2D en React + Vite para practicar secuencias, patrones, logica, clasificacion y pensamiento computacional basico.

## Arquitectura

```text
src/
  app/                         # Entrada de la aplicacion
    App.jsx
    styles/
  assets/
    images/                    # Imagenes reales del juego
      backgrounds/
      characters/
      patterns/
      ui/
  components/                  # Pantallas y piezas reutilizables del juego
    StartScreen.jsx
    StoryMode.jsx
    Menu.jsx
    LevelGame.jsx
    PatternBuilder.jsx
    PatternGuess.jsx
    PatternBoard.jsx
    PatternSlot.jsx
    PatternPiece.jsx
    Character.jsx
    Feedback.jsx
  game/                        # Datos, validacion y motor del juego
    levels.js
    patterns.js
    gameEngine.js
    validation.js
  pages/
    Game.jsx                   # Estado global y flujo entre pantallas
```

## Flujo MVP

```text
start -> story -> menu -> game -> final
                    |
                    -> builder -> guess -> menu
```

## Scripts

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Create a production build:

```bash
pnpm build
```
