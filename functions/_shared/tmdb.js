const TMDB_BASE_URL = 'https://api.themoviedb.org/3'

// Calls TMDB with our secret token and returns a JSON Response for the browser
export async function fetchFromTmdb(env, path, params = {}) {
  if (!env.TMDB_ACCESS_TOKEN) {
    return Response.json(
      { message: 'TMDB API token is not configured' },
      { status: 500 },
    )
  }

  const url = new URL(`${TMDB_BASE_URL}${path}`)
  url.searchParams.set('language', 'en-US')

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  }

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${env.TMDB_ACCESS_TOKEN}`,
        Accept: 'application/json',
      },
    })

    if (!response.ok) {
      // A movie that does not exist stays a 404; anything else is our problem
      const status = response.status === 404 ? 404 : 502
      return Response.json(
        { message: 'TMDB request failed', upstreamStatus: response.status },
        { status },
      )
    }

    return Response.json(await response.json())
  } catch (error) {
    console.error('TMDB connection error:', error.message)

    return Response.json(
      { message: 'Unable to connect to TMDB' },
      { status: 502 },
    )
  }
}

// TMDB only serves the first 500 pages of any list
export function readPage(value) {
  const page = Number.parseInt(value, 10)
  if (Number.isNaN(page) || page < 1) return 1
  return Math.min(page, 500)
}
