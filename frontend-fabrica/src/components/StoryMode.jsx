import { storySlides, uiImages } from '../assets/images/gameAssets'
import './GameScreens.css'

export function StoryMode({ slideIndex, onSkip }) {
  const slide = storySlides[slideIndex]

  return (
    <section className="story-cover">
      <img
        key={slide.id}
        className="story-cover__image story-cover__image--animated"
        src={slide.image}
        alt={slide.title}
      />
      <img
        className="story-cover__play-icon"
        src={uiImages.iconoReproduccionHistoria}
        alt=""
      />
      <button className="story-cover__skip" type="button" onClick={onSkip}>
        <img src={uiImages.botonSaltar} alt="Saltar historia" />
      </button>
    </section>
  )
}
