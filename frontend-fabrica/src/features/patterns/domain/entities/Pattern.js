export class Pattern {
  constructor({ id, name, category, status, description, complexity }) {
    this.id = id
    this.name = name
    this.category = category
    this.status = status
    this.description = description
    this.complexity = complexity
  }

  isReady() {
    return this.status === 'Disponible'
  }
}
