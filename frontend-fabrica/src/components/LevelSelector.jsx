import { uiImages } from '../assets/images/gameAssets'
import './GameScreens.css'

export function LevelSelector({ unlockedLevels, onSelectLevel, onBack }) {
  return (
    <section className="level-selector-screen">
      <button className="level-selector-screen__back" type="button" onClick={onBack}>
        <img src={uiImages.botonSalir} alt="Volver al menu" />
      </button>

      <div className="level-selector-grid" role="list">
        {unlockedLevels.map((isUnlocked, index) => {
          const levelNumber = index + 1

          return (
            <button
              key={`level-${levelNumber}`}
              className={`level-selector-card${isUnlocked ? '' : ' is-locked'}`}
              type="button"
              disabled={!isUnlocked}
              onClick={() => onSelectLevel(index)}
              role="listitem"
            >
              <img src={uiImages.capLevelImages[index]} alt={`Nivel ${levelNumber}`} />
            </button>
          )
        })}
      </div>
    </section>
  )
}
