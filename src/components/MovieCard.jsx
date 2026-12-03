import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

import { imageUrl } from '../utils/imageUrl'
import { formatRating } from '../utils/formatRating'
import styles from './MovieCard.module.css'

export default function MovieCard({ movie }) {
  const poster = imageUrl(movie.poster_path, 'w342')
  const year = movie.release_date ? movie.release_date.slice(0, 4) : null
  const isRated = movie.vote_count > 0

  return (
    <Link to={`/movies/${movie.id}`} className={styles.card}>
      <div className={styles.poster}>
        {poster ? (
          <img src={poster} alt={movie.title} loading="lazy" />
        ) : (
          <span className={styles.noPoster}>{movie.title}</span>
        )}
      </div>

      <h3 className={styles.title}>{movie.title}</h3>

      <p className={styles.meta}>
        {year && <span>{year}</span>}
        <span className={styles.rating}>
          {isRated ? (
            <>
              <Star size={12} aria-hidden="true" />
              {formatRating(movie.vote_average)}
            </>
          ) : (
            'Not rated'
          )}
        </span>
      </p>
    </Link>
  )
}
