import { fetchFromTmdb, readPage } from '../../_shared/tmdb.js'

const ALLOWED_SORTS = [
  'popularity.desc',
  'vote_average.desc',
  'primary_release_date.desc',
]

export async function onRequestGet({ request, env }) {
  const params = new URL(request.url).searchParams
  const genre = params.get('genre')
  const year = params.get('year')
  const sort = ALLOWED_SORTS.includes(params.get('sort'))
    ? params.get('sort')
    : 'popularity.desc'

  return fetchFromTmdb(env, '/discover/movie', {
    sort_by: sort,
    page: readPage(params.get('page')),
    with_genres: /^\d+$/.test(genre) ? genre : undefined,
    primary_release_year: /^\d{4}$/.test(year) ? year : undefined,
    // Without a minimum, "top rated" fills up with movies that have one vote
    'vote_count.gte': sort === 'vote_average.desc' ? 200 : undefined,
    // Newest first would otherwise start with films that are years away
    'primary_release_date.lte':
      sort === 'primary_release_date.desc'
        ? new Date().toISOString().slice(0, 10)
        : undefined,
    include_adult: 'false',
  })
}
