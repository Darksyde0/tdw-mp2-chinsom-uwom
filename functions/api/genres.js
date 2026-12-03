import { fetchFromTmdb } from '../_shared/tmdb.js'

export async function onRequestGet({ env }) {
  return fetchFromTmdb(env, '/genre/movie/list')
}
