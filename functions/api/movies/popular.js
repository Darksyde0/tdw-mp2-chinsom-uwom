export async function onRequestGet({ env }) {
  if (!env.TMDB_ACCESS_TOKEN) {
    return Response.json(
      { message: 'TMDB API token is not configured' },
      { status: 500 },
    )
  }

  try {
    const response = await fetch(
      'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1',
      {
        headers: {
          Authorization: `Bearer ${env.TMDB_ACCESS_TOKEN}`,
          Accept: 'application/json',
        },
      },
    )

    if (!response.ok) {
      console.error('TMDB API error:', response.status)

      return Response.json(
        {
          message: 'Failed to retrieve popular movies',
          upstreamStatus: response.status,
        },
        { status: 502 },
      )
    }

    const data = await response.json()

    return Response.json(data)
  } catch (error) {
    console.error('TMDB connection error:', error.message)

    return Response.json(
      { message: 'Unable to connect to TMDB' },
      { status: 502 },
    )
  }
}
