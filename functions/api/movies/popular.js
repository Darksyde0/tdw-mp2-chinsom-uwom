import { fetchFromTmdb, readPage } from '../../_shared/tmdb.js'

export async function onRequestGet({ request, env }) {
  const params = new URL(request.url).searchParams

  return fetchFromTmdb(env, '/movie/popular', {
    page: readPage(params.get('page')),
  })
}
