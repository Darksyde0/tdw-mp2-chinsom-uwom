import { Link, useLocation } from 'react-router-dom'
import { Heart } from 'lucide-react'

import { useSession } from '../hooks/useAuth'
import { useFavourites, useToggleFavourite } from '../hooks/useFavourites'
import styles from './FavouriteButton.module.css'

export default function FavouriteButton({ movie }) {
  const { data: session } = useSession()
  const { data: favourites = [] } = useFavourites()
  const toggle = useToggleFavourite()
  const location = useLocation()

  // Logged out: the button takes you to Login, then back to this movie
  if (!session) {
    return (
      <Link
        to="/login"
        state={{ from: location.pathname }}
        className={styles.button}
      >
        <Heart size={16} aria-hidden="true" />
        Log in to favourite
      </Link>
    )
  }

  const isFavourite = favourites.some((saved) => saved.id === movie.id)

  return (
    <button
      type="button"
      className={`${styles.button} ${isFavourite ? styles.active : ''}`}
      onClick={() => toggle.mutate({ movie, isFavourite })}
      disabled={toggle.isPending}
      aria-pressed={isFavourite}
    >
      <Heart size={16} aria-hidden="true" />
      {isFavourite ? 'In your favourites' : 'Add to favourites'}
    </button>
  )
}
