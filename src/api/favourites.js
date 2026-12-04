import { supabase } from '../lib/supabase'

// The favourites table stores enough to draw a MovieCard, so the
// Account page needs no extra TMDB requests.
const columns = 'movie_id, title, poster_path, release_date, vote_average'

// Turn a database row back into the movie shape MovieCard expects
function toMovie(row) {
  return {
    id: row.movie_id,
    title: row.title,
    poster_path: row.poster_path,
    release_date: row.release_date,
    vote_average: row.vote_average,
    vote_count: row.vote_average > 0 ? 1 : 0,
  }
}

export async function getFavourites() {
  const { data, error } = await supabase
    .from('favourites')
    .select(columns)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data.map(toMovie)
}

// user_id is filled in by the database (default auth.uid()), and RLS
// makes sure a user can only ever touch their own rows.
export async function addFavourite(movie) {
  const { error } = await supabase.from('favourites').insert({
    movie_id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_count > 0 ? movie.vote_average : 0,
  })

  if (error) throw error
}

export async function removeFavourite(movieId) {
  const { error } = await supabase
    .from('favourites')
    .delete()
    .eq('movie_id', movieId)

  if (error) throw error
}
