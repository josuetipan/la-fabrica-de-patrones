import { HomePage } from '../shared/ui/pages/HomePage/HomePage'
import { createPatternCatalog } from '../features/patterns/application/createPatternCatalog'
import { LocalPatternRepository } from '../features/patterns/infrastructure/repositories/LocalPatternRepository'

const patternRepository = new LocalPatternRepository()
const patternCatalog = createPatternCatalog(patternRepository)

export function App() {
  const patterns = patternCatalog.listFeaturedPatterns()

  return <HomePage patterns={patterns} />
}
