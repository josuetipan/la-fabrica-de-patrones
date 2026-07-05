# La Fabrica de Patrones

Frontend en React + Vite con pnpm, organizado con Atomic Design para la interfaz y arquitectura hexagonal para separar dominio, aplicacion e infraestructura.

## Arquitectura

```text
src/
  app/                         # Composicion de la aplicacion
    App.jsx
    styles/
  features/
    patterns/
      domain/                  # Entidades y puertos
      application/             # Casos de uso
      infrastructure/          # Adaptadores, repositorios y datos externos
  shared/
    ui/
      atoms/                   # Componentes pequenos y reutilizables
      molecules/               # Composiciones simples
      organisms/               # Bloques de interfaz
      templates/               # Layouts de pagina
      pages/                   # Pantallas
```

## Scripts

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Create a production build:

```bash
pnpm build
```
