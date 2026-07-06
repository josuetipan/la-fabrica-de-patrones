import { characters } from '../assets/images/gameAssets'
import './Character.css'

const characterConfig = {
  michi: {
    name: 'Michi Money',
    role: 'Guia de la fabrica',
    speech: {
      idle: 'Elige una pieza para completar la maquina.',
      thinking: 'Buena pista. Pruebala en el espacio vacio.',
      success: 'Excelente, el patron sigue funcionando.',
      error: 'Casi. Mira la secuencia otra vez con calma.',
    },
  },
  gata: {
    name: 'Nina Logica',
    role: 'Asistente de patrones',
    speech: {
      idle: 'Busca lo que se repite.',
      thinking: 'Compara la primera y la tercera pieza.',
      success: 'La regla del patron esta clara.',
      error: 'Sin problema, probemos otra relacion.',
    },
  },
  perro: {
    name: 'Toby Turbo',
    role: 'Entrega piezas',
    speech: {
      idle: 'Tengo piezas listas para usar.',
      thinking: 'Arrastra o toca la pieza.',
      success: 'Entrega perfecta.',
      error: 'Traigo mas piezas para intentar.',
    },
  },
}

export function Character({ type, mood = 'idle' }) {
  const character = characterConfig[type]

  return (
    <article className={`character character--${type} character--${mood}`}>
      <img
        className="character__avatar"
        src={characters[type][mood]}
        alt={character.name}
      />
      <div className="character__copy">
        <strong>{character.name}</strong>
        <span>{character.role}</span>
        <p>{character.speech[mood]}</p>
      </div>
    </article>
  )
}
