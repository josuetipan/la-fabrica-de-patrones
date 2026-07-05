import { Badge } from '../../atoms/Badge/Badge'
import './PatternCard.css'

export function PatternCard({ pattern }) {
  const statusTone = pattern.isReady() ? 'success' : 'warning'

  return (
    <article className="pattern-card">
      <div className="pattern-card__header">
        <span className="pattern-card__category">{pattern.category}</span>
        <Badge tone={statusTone}>{pattern.status}</Badge>
      </div>
      <h3>{pattern.name}</h3>
      <p>{pattern.description}</p>
      <span className="pattern-card__meta">Complejidad: {pattern.complexity}</span>
    </article>
  )
}
