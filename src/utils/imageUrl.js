const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'

// Builds a TMDB image address, or returns null when the movie has no image
export function imageUrl(path, size = 'w500') {
  if (!path) return null
  return `${IMAGE_BASE_URL}/${size}${path}`
}
