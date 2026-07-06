import { uiImages } from '../assets/images/gameAssets'
import './Feedback.css'

export function Feedback({ feedbackState, message, onPrimaryAction, primaryLabel }) {
  if (feedbackState === 'idle') {
    return null
  }

  const isSuccess = feedbackState === 'success'

  return (
    <div className={`feedback feedback--${feedbackState}`} role="status">
      <div className="feedback__panel">
        <span className="feedback__spark" aria-hidden="true">
          <img
            src={isSuccess ? uiImages.iconoCorrecto : uiImages.iconoIncorrecto}
            alt=""
          />
        </span>
        <div>
          <h2>{isSuccess ? 'Muy bien' : 'Intentemos otra vez'}</h2>
          <p>{message}</p>
        </div>
        <button type="button" onClick={onPrimaryAction}>
          <img
            src={
              isSuccess ? uiImages.botonSiguiente : uiImages.botonReintentar
            }
            alt={primaryLabel}
          />
        </button>
      </div>
    </div>
  )
}
