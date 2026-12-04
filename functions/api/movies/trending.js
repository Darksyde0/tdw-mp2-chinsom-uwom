import { fetchFromTmdb, readPage } from '../../_shared/tmdb.js'

export async function onRequestGet({ request, env }) {
  const params = new URL(request.url).searchParams
  const period = params.get('period') === 'day' ? 'day' : 'week'

  return fetchFromTmdb(env, `/trending/movie/${period}`, {
    page: readPage(params.get('page')),
  })
}
