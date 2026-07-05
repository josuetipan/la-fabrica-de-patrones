import './AppShell.css'

export function AppShell({ children }) {
  return (
    <main className="app-shell">
      <header className="app-shell__header">
        <a className="app-shell__brand" href="/">
          La Fabrica de Patrones
        </a>
        <nav aria-label="Principal">
          <a href="#catalogo">Catalogo</a>
          <a href="#arquitectura">Arquitectura</a>
        </nav>
      </header>
      {children}
    </main>
  )
}
