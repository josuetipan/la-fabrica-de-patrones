import { PatternCard } from '../../molecules/PatternCard/PatternCard'
import './PatternCatalog.css'

export function PatternCatalog({ patterns }) {
  return (
    <section className="pattern-catalog" aria-labelledby="pattern-catalog-title">
      <div className="pattern-catalog__heading">
        <span>Catalogo inicial</span>
        <h2 id="pattern-catalog-title">Patrones destacados</h2>
      </div>
      <div className="pattern-catalog__grid">
        {patterns.map((pattern) => (
          <PatternCard key={pattern.id} pattern={pattern} />
        ))}
      </div>
    </section>
  )
}
