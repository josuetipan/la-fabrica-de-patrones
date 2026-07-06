import { backgrounds, uiImages } from '../assets/images/gameAssets'
import './GameScreens.css'

export function Menu({ onPlay, onBuilder, onExit }) {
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
        <img src={backgrounds.modoA} alt="Modo A: iniciar juego" />
      </button>
      <button
        className="lobby-cover__mode lobby-cover__mode--builder"
        type="button"
        onClick={onBuilder}
      >
        <img src={backgrounds.modoB} alt="Modo B: crear secuencia" />
      </button>
    </section>
  )
}
