export async function onRequestGet({ env }) {
  if (!env.TMDB_ACCESS_TOKEN) {
    return Response.json(
      { message: 'TMDB API token is not configured' },
      { status: 500 },
    )
  }

  try {
    const response = await fetch(
      'https://api.themoviedb.org/3/genre/movie/list?language=en-US',
      {
        headers: {
          Authorization: `Bearer ${env.TMDB_ACCESS_TOKEN}`,
          Accept: 'application/json',
        },
      },
    )

    if (!response.ok) {
      return Response.json(
        {
          message: 'Failed to retrieve genres',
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
