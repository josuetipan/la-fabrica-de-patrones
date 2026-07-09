import { backgrounds, uiImages } from '../assets/images/gameAssets'
import './GameScreens.css'

export function Menu({ onPlay, onExit }) {
  return (
    <section className="lobby-cover">
      <img
        className="lobby-cover__image"
        src={backgrounds.pantallaLobby}
        alt="Menu principal"
      />
      <button
        className="lobby-cover__exit"
        type="button"
        onClick={onExit}
      >
        <img src={uiImages.botonSalir} alt="Salir" />
      </button>
      <button
        className="lobby-cover__mode lobby-cover__mode--play"
        type="button"
        onClick={onPlay}
      >
        <img src={backgrounds.modoA} alt="Iniciar juego" />
      </button>
      <img
        className="lobby-cover__age-icon"
        src={uiImages.rangoEdad}
        alt="Rango de edad"
      />
    </section>
  )
}
