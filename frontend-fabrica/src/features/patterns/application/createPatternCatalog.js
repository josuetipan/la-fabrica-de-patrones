export function createPatternCatalog(patternRepository) {
  return {
    listFeaturedPatterns() {
      return patternRepository.findFeatured()
    },
  }
}
