import { fetchFromTmdb } from '../../_shared/tmdb.js'

export async function onRequestGet({ params, env }) {
  if (!/^\d+$/.test(params.id)) {
    return Response.json({ message: 'Invalid movie id' }, { status: 400 })
  }

  // One request returns the details, the cast and the videos together
  return fetchFromTmdb(env, `/movie/${params.id}`, {
    append_to_response: 'credits,videos',
  })
}
