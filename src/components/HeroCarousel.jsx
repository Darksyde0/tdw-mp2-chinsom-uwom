import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

import PosterCarousel from './PosterCarousel'
import { useGenres } from '../hooks/useGenres'
import { imageUrl } from '../utils/imageUrl'
import { formatRating } from '../utils/formatRating'
import styles from './HeroCarousel.module.css'

export default function HeroCarousel({ movies }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { data: genreData } = useGenres()

  const movie = movies[selectedIndex]
  const backdrop = imageUrl(movie.backdrop_path, 'original')
  const year = movie.release_date ? movie.release_date.slice(0, 4) : null
  const genres = (movie.genre_ids ?? [])
    .map((id) => genreData?.genres.find((genre) => genre.id === id)?.name)
    .filter(Boolean)
    .slice(0, 3)

  return (
    <section className={styles.hero} aria-label="Featured movies">
      {backdrop && (
        <img key={movie.id} className={styles.backdrop} src={backdrop} alt="" />
      )}
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div key={movie.id} className={styles.info}>
          <h1 className={styles.title}>{movie.title}</h1>

          <p className={styles.meta}>
            {movie.vote_count > 0 && (
              <span className={styles.rating}>
                <Star size={14} aria-hidden="true" />
                {formatRating(movie.vote_average)}
                <span className={styles.votes}>
                  ({movie.vote_count.toLocaleString('en')})
                </span>
              </span>
            )}
            {year && <span>{year}</span>}
            {genres.length > 0 && <span>{genres.join(', ')}</span>}
          </p>

          {movie.overview && (
            <p className={styles.overview}>{movie.overview}</p>
          )}

          <Link to={`/movies/${movie.id}`} className={styles.primaryButton}>
            View details
          </Link>
        </div>

        <PosterCarousel
          movies={movies}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
        />
      </div>
    </section>
  )
}
