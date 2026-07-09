import { backgrounds, uiImages } from '../assets/images/gameAssets'
import './GameScreens.css'

export function StartScreen({ onStart }) {
  return (
    <section className="start-cover">
      <img
        className="start-cover__image"
        src={backgrounds.pantallaPrincipal}
        alt="Pantalla principal de La Fabrica de Patrones"
      />
      <img
        className="start-cover__age-icon"
        src={uiImages.rangoEdad}
        alt="Rango de edad"
      />
      <button className="game-button game-button--primary" type="button" onClick={onStart}>
        <img src={uiImages.botonEmpezar} alt="Empezar" />
      </button>
    </section>
  )
}
