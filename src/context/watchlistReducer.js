// Only the fields a movie card needs are kept, not the whole TMDB response
export function toSavedMovie(movie) {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    vote_count: movie.vote_count,
  }
}

export function watchlistReducer(state, action) {
  switch (action.type) {
    case 'ADD_MOVIE':
      // Adding a movie that is already saved changes nothing
      if (state.some((movie) => movie.id === action.movie.id)) return state
      return [toSavedMovie(action.movie), ...state]

    case 'REMOVE_MOVIE':
      return state.filter((movie) => movie.id !== action.id)

    case 'CLEAR_WATCHLIST':
      return []

    default:
      return state
  }
}
