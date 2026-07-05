import { Pattern } from '../../domain/entities/Pattern'
import { PatternRepository } from '../../domain/ports/PatternRepository'
import { patternSeed } from '../data/patternSeed'

export class LocalPatternRepository extends PatternRepository {
  findFeatured() {
    return patternSeed.map((pattern) => new Pattern(pattern))
  }
}
