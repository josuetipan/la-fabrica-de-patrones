import { Button } from '../../atoms/Button/Button'
import { PatternCatalog } from '../../organisms/PatternCatalog/PatternCatalog'
import { AppShell } from '../../templates/AppShell/AppShell'
import './HomePage.css'

export function HomePage({ patterns }) {
  return (
    <AppShell>
      <section className="home-hero">
        <div className="home-hero__content">
          <span className="home-hero__eyebrow">Frontend base</span>
          <h1>Arquitectura React lista para crecer</h1>
          <p>
            Separacion por Atomic Design para interfaz y arquitectura hexagonal
            para aislar dominio, casos de uso e infraestructura.
          </p>
          <div className="home-hero__actions">
            <Button>Crear patron</Button>
            <Button variant="secondary">Ver catalogo</Button>
          </div>
        </div>
        <aside className="home-hero__panel" id="arquitectura">
          <h2>Estructura</h2>
          <ul>
            <li>shared/ui: atoms, molecules, organisms, templates, pages</li>
            <li>features/patterns/domain: entidades y puertos</li>
            <li>features/patterns/application: casos de uso</li>
            <li>features/patterns/infrastructure: adaptadores</li>
          </ul>
        </aside>
      </section>

      <div id="catalogo">
        <PatternCatalog patterns={patterns} />
      </div>
    </AppShell>
  )
}
