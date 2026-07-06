import { backgrounds } from '../assets/images/gameAssets'
import './FactoryBackground.css'

export function FactoryBackground({ children }) {
  return (
    <main className="factory-world">
      <img className="factory-world__scene" src={backgrounds.escenario} alt="" />
      <div className="factory-world__content">{children}</div>
    </main>
  )
}
