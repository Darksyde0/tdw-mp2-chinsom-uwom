export async function getPopularMovies() {
  const response = await fetch('/api/movies/popular')

  if (!response.ok) {
    throw new Error('Failed to load popular movies')
  }

  return response.json()
}
