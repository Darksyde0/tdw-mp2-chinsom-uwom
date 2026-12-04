import { Bookmark, BookmarkCheck } from 'lucide-react'
import { useWatchlist } from '../hooks/useWatchlist'
import styles from './WatchlistButton.module.css'

export default function WatchlistButton({ movie }) {
  const { watchlist, dispatch } = useWatchlist()
  const isSaved = watchlist.some((saved) => saved.id === movie.id)

  const toggle = () =>
    dispatch(
      isSaved
        ? { type: 'REMOVE_MOVIE', id: movie.id }
        : { type: 'ADD_MOVIE', movie },
    )

  return (
    <button
      type="button"
      className={`${styles.button} ${isSaved ? styles.saved : ''}`}
      onClick={toggle}
      aria-pressed={isSaved}
    >
      {isSaved ? (
        <BookmarkCheck size={16} aria-hidden="true" />
      ) : (
        <Bookmark size={16} aria-hidden="true" />
      )}
      {isSaved ? 'In your watchlist' : 'Add to watchlist'}
    </button>
  )
}
