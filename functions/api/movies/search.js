import { fetchFromTmdb, readPage } from '../../_shared/tmdb.js'

export async function onRequestGet({ request, env }) {
  const params = new URL(request.url).searchParams
  const query = (params.get('q') ?? '').trim().slice(0, 100)
  const year = params.get('year')

  if (!query) {
    return Response.json(
      { message: 'A search term is required' },
      { status: 400 },
    )
  }

  return fetchFromTmdb(env, '/search/movie', {
    query,
    page: readPage(params.get('page')),
    primary_release_year: /^\d{4}$/.test(year) ? year : undefined,
    include_adult: 'false',
  })
}
