import { useCallback, useEffect, useRef, useState } from 'react'
import { FactoryBackground } from '../components/FactoryBackground'
import { LevelGame } from '../components/LevelGame'
import { Menu } from '../components/Menu'
import { PatternBuilder } from '../components/PatternBuilder'
import { PatternGuess } from '../components/PatternGuess'
import { StartScreen } from '../components/StartScreen'
import { StoryMode } from '../components/StoryMode'
import { LevelSelector } from '../components/LevelSelector'
import { backgrounds, storySlides, uiImages } from '../assets/images/gameAssets'
import storyMusic from '../assets/audio/Alegria Show - KiKiKíKoKoKóPista Musical.mp3'
import backgroundMusic from '../assets/audio/Música Bosque Mágico Instrumental│Música instrumental relajante.mp3'
import {
  generateGuessPattern,
  getNextGamePosition,
  savePattern,
} from '../game/gameEngine'
import { createRandomLevels } from '../game/levels'
import './Game.css'

const initialFeedbackState = 'idle'
const minCustomPatterns = 5

export function Game() {
  const storyMusicRef = useRef(null)
  const backgroundMusicRef = useRef(null)
  const [screen, setScreen] = useState('start')
  const [gameLevels, setGameLevels] = useState(() => createRandomLevels())
  const [storyIndex, setStoryIndex] = useState(0)
  const [levelIndex, setLevelIndex] = useState(0)
  const [unlockedLevels, setUnlockedLevels] = useState(() => Array(12).fill(false).map((_, index) => index === 0))
  const [sequenceIndex, setSequenceIndex] = useState(0)
  const [selectedItemId, setSelectedItemId] = useState(null)
  const [builderPattern, setBuilderPattern] = useState([])
  const [customPatterns, setCustomPatterns] = useState([])
  const [guessPattern, setGuessPattern] = useState(null)
  const [customGuessIndex, setCustomGuessIndex] = useState(0)
  const [feedbackState, setFeedbackState] = useState(initialFeedbackState)
  const [isMusicMuted, setIsMusicMuted] = useState(false)

  useEffect(() => {
    const storyAudio = new Audio(storyMusic)
    const backgroundAudio = new Audio(backgroundMusic)

    storyAudio.loop = true
    storyAudio.volume = 0.3
    backgroundAudio.loop = true
    backgroundAudio.volume = 0.24
    storyMusicRef.current = storyAudio
    backgroundMusicRef.current = backgroundAudio

    return () => {
      storyAudio.pause()
      backgroundAudio.pause()
      storyMusicRef.current = null
      backgroundMusicRef.current = null
    }
  }, [])

  const pauseMusic = useCallback((music) => {
    if (music) {
      music.pause()
    }
  }, [])

  const playMusic = useCallback((music) => {
    if (!music || !music.paused) {
      return
    }

    music.muted = isMusicMuted
    music.play().catch(() => {
      // The browser may wait for another user gesture before allowing audio.
    })
  }, [isMusicMuted])

  const playStoryMusic = useCallback(() => {
    pauseMusic(backgroundMusicRef.current)
    playMusic(storyMusicRef.current)
  }, [pauseMusic, playMusic])

  const playBackgroundMusic = useCallback(() => {
    pauseMusic(storyMusicRef.current)
    playMusic(backgroundMusicRef.current)
  }, [pauseMusic, playMusic])

  useEffect(() => {
    if (screen !== 'story') {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      if (storyIndex === storySlides.length - 1) {
        setSelectedItemId(null)
        setFeedbackState(initialFeedbackState)
        playBackgroundMusic()
        setScreen('menu')
        return
      }

      setStoryIndex((currentIndex) => currentIndex + 1)
    }, 5000)

    return () => window.clearTimeout(timerId)
  }, [screen, storyIndex, playBackgroundMusic])

  const resetRoundState = () => {
    setSelectedItemId(null)
    setFeedbackState(initialFeedbackState)
  }

  const toggleBackgroundMusic = () => {
    const nextMutedState = !isMusicMuted

    setIsMusicMuted(nextMutedState)

    ;[storyMusicRef.current, backgroundMusicRef.current].forEach((music) => {
      if (music) {
        music.muted = nextMutedState
      }
    })

    if (nextMutedState) {
      return
    }

    if (screen === 'story') {
      playStoryMusic()
      return
    }

    if (screen !== 'start') {
      playBackgroundMusic()
    }
  }

  const goToMenu = () => {
    resetRoundState()
    playBackgroundMusic()
    setScreen('menu')
  }

  const startStory = () => {
    playStoryMusic()
    setStoryIndex(0)
    setScreen('story')
  }

  const goToStart = () => {
    resetRoundState()
    setStoryIndex(0)
    pauseMusic(storyMusicRef.current)
    pauseMusic(backgroundMusicRef.current)
    setScreen('start')
  }

  const startGameMode = () => {
    playBackgroundMusic()
    setGameLevels(createRandomLevels())
    setLevelIndex(0)
    setSequenceIndex(0)
    setUnlockedLevels(Array(12).fill(false).map((_, index) => index === 0))
    resetRoundState()
    setScreen('level-selector')
  }

  const continueGame = () => {
    const nextPosition = getNextGamePosition(levelIndex, sequenceIndex, gameLevels)

    resetRoundState()
    setScreen(nextPosition.screen)
    setLevelIndex(nextPosition.levelIndex)
    setSequenceIndex(nextPosition.sequenceIndex)

    if (nextPosition.screen === 'level-selector' && levelIndex + 1 < gameLevels.length) {
      setUnlockedLevels((currentUnlockedLevels) => {
        const nextUnlocked = [...currentUnlockedLevels]
        nextUnlocked[levelIndex + 1] = true
        return nextUnlocked
      })
    }
  }

  const handleSelectLevel = (selectedLevelIndex) => {
    if (!unlockedLevels[selectedLevelIndex]) {
      return
    }

    playBackgroundMusic()
    setLevelIndex(selectedLevelIndex)
    setSequenceIndex(0)
    resetRoundState()
    setScreen('game')
  }

  const handleBackToMenu = () => {
    resetRoundState()
    goToMenu()
  }

  const addBuilderItem = (itemId) => {
    if (!itemId || builderPattern.length >= 8) {
      return
    }

    setBuilderPattern((currentPattern) => [...currentPattern, itemId])
  }

  const saveBuilderPattern = () => {
    const savedPattern = savePattern(builderPattern)

    if (savedPattern.length < 4) {
      return
    }

    resetRoundState()
    const nextCustomPatterns = [...customPatterns, savedPattern]
    setCustomPatterns(nextCustomPatterns)
    setBuilderPattern([])

    if (nextCustomPatterns.length >= minCustomPatterns) {
      setGuessPattern(nextCustomPatterns.map((pattern) => generateGuessPattern(pattern)))
      setCustomGuessIndex(0)
      setScreen('guess')
    }
  }

  const finishCustomGuess = () => {
    resetRoundState()

    if (guessPattern && customGuessIndex < guessPattern.length - 1) {
      setCustomGuessIndex((currentIndex) => currentIndex + 1)
      return
    }

    setBuilderPattern([])
    setCustomPatterns([])
    setGuessPattern(null)
    setCustomGuessIndex(0)
    setScreen('final')
  }

  const exitCustomMode = () => {
    setBuilderPattern([])
    setCustomPatterns([])
    setGuessPattern(null)
    setCustomGuessIndex(0)
    goToMenu()
  }

  const renderScreen = () => {
    if (screen === 'start') {
      return <StartScreen onStart={startStory} />
    }

    if (screen === 'story') {
      return <StoryMode slideIndex={storyIndex} onSkip={goToMenu} />
    }

    if (screen === 'menu') {
      return (
        <Menu
          onPlay={startGameMode}
          onExit={goToStart}
        />
      )
    }

    if (screen === 'level-selector') {
      return (
        <LevelSelector
          unlockedLevels={unlockedLevels}
          onSelectLevel={handleSelectLevel}
          onBack={handleBackToMenu}
        />
      )
    }

    if (screen === 'game') {
      return (
        <LevelGame
          key={`${levelIndex}-${sequenceIndex}`}
          level={gameLevels[levelIndex]}
          levelIndex={levelIndex}
          sequenceIndex={sequenceIndex}
          totalLevels={gameLevels.length}
          selectedItemId={selectedItemId}
          feedbackState={feedbackState}
          onSelectItem={setSelectedItemId}
          onFeedback={setFeedbackState}
          onContinue={continueGame}
          onExit={goToMenu}
        />
      )
    }

    if (screen === 'builder') {
      return (
        <PatternBuilder
          builderPattern={builderPattern}
          savedPatternsCount={customPatterns.length}
          minPatterns={minCustomPatterns}
          selectedItemId={selectedItemId}
          onSelectItem={setSelectedItemId}
          onAddItem={addBuilderItem}
          onRemoveLast={() => setBuilderPattern((pattern) => pattern.slice(0, -1))}
          onSave={saveBuilderPattern}
          onBack={goToMenu}
        />
      )
    }

    if (screen === 'guess' && guessPattern) {
      return (
        <PatternGuess
          key={`custom-guess-${customGuessIndex}`}
          guessPattern={guessPattern[customGuessIndex]}
          guessIndex={customGuessIndex}
          totalGuesses={guessPattern.length}
          selectedItemId={selectedItemId}
          feedbackState={feedbackState}
          onSelectItem={setSelectedItemId}
          onFeedback={setFeedbackState}
          onFinish={finishCustomGuess}
          onExit={exitCustomMode}
        />
      )
    }

    return (
      <section className="final-cover">
        <img
          className="final-cover__image"
          src={backgrounds.pantallaFinal}
          alt=""
        />
        <button
          className="final-cover__button final-cover__button--retry"
          type="button"
          onClick={startGameMode}
        >
          <img src={uiImages.botonReintentar} alt="Reintentar" />
        </button>
        <button
          className="final-cover__button final-cover__button--exit"
          type="button"
          onClick={goToMenu}
        >
          <img src={uiImages.botonSalir} alt="Salir" />
        </button>
      </section>
    )
  }

  const musicToggleButton = (
    <button
      className={`music-toggle ${isMusicMuted ? 'is-muted' : ''}`}
      type="button"
      onClick={toggleBackgroundMusic}
      aria-label={isMusicMuted ? 'Activar musica' : 'Silenciar musica'}
    >
      <span className="music-toggle__icon" aria-hidden="true" />
    </button>
  )
  const shouldShowMusicToggle = screen !== 'start'

  if (screen === 'start' || screen === 'story' || screen === 'menu') {
    return (
      <>
        {shouldShowMusicToggle && musicToggleButton}
        {renderScreen()}
      </>
    )
  }

  return (
    <>
      {shouldShowMusicToggle && musicToggleButton}
      <FactoryBackground>
        <div className="game-layout">
          <div className="game-layout__main">{renderScreen()}</div>
        </div>
      </FactoryBackground>
    </>
  )
}
