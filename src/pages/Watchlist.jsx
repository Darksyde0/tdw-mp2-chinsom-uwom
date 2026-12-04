import { Link } from 'react-router-dom'
import { X } from 'lucide-react'

import { useWatchlist } from '../hooks/useWatchlist'
import MovieCard from '../components/MovieCard'
import EmptyState from '../components/EmptyState'
import styles from './Watchlist.module.css'

export default function Watchlist() {
  const { watchlist, dispatch } = useWatchlist()
  const count = watchlist.length

  if (count === 0) {
    return (
      <EmptyState
        title="Your watchlist is empty"
        message="Save movies you want to watch from their details page, and they will wait for you here."
      >
        <Link to="/movies" className={styles.button}>
          Explore movies
        </Link>
      </EmptyState>
    )
  }

  return (
    <section>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Watchlist</h1>
          <p className={styles.subtitle}>
            {count} {count === 1 ? 'movie' : 'movies'} saved in this browser
          </p>
        </div>
        <button
          type="button"
          className={styles.clear}
          onClick={() => dispatch({ type: 'CLEAR_WATCHLIST' })}
        >
          Clear all
        </button>
      </header>

      <ul className={styles.grid}>
        {watchlist.map((movie) => (
          <li key={movie.id} className={styles.item}>
            <MovieCard movie={movie} />
            <button
              type="button"
              className={styles.remove}
              onClick={() => dispatch({ type: 'REMOVE_MOVIE', id: movie.id })}
              aria-label={`Remove ${movie.title} from your watchlist`}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
