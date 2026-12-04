export async function getPopularMovies() {
  const response = await fetch('/api/movies/popular')

  if (!response.ok) {
    throw new Error('Failed to load popular movies')
  }

  return response.json()
}

export async function getGenres() {
  const response = await fetch('/api/genres')

  if (!response.ok) {
    throw new Error('Failed to load genres')
  }

  return response.json()
}

// Explore page: text search, or browse with filters and sorting
export async function getExploreMovies({ q, genre, year, sort, page }) {
  const params = new URLSearchParams({ page: String(page) })
  let endpoint = '/api/movies/discover'

  if (q) {
    endpoint = '/api/movies/search'
    params.set('q', q)
  } else {
    if (genre) params.set('genre', genre)
    if (sort) params.set('sort', sort)
  }
  if (year) params.set('year', year)

  const response = await fetch(`${endpoint}?${params}`)

  if (!response.ok) {
    throw new Error('Failed to load movies')
  }

  return response.json()
}

export async function getMovieDetails(id) {
  const response = await fetch(`/api/movies/${id}`)

  if (!response.ok) {
    const error = new Error('Failed to load this movie')
    error.status = response.status
    throw error
  }

  return response.json()
}

export async function getTrendingMovies(period, page) {
  const params = new URLSearchParams({ period, page: String(page) })
  const response = await fetch(`/api/movies/trending?${params}`)

  if (!response.ok) {
    throw new Error('Failed to load trending movies')
  }

  return response.json()
}
