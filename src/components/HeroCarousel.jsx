import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

import PosterCarousel from './PosterCarousel'
import { useGenres } from '../hooks/useGenres'
import { imageUrl } from '../utils/imageUrl'
import { formatRating } from '../utils/formatRating'
import styles from './HeroCarousel.module.css'

export default function HeroCarousel({ movies }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const { data: genreData } = useGenres()

  // Move to the next movie every 5 seconds. The timer restarts whenever
  // the movie changes, so a click gives the new movie a full 5 seconds.
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (isPaused || reduceMotion || movies.length < 2) return

    const timer = setTimeout(() => {
      setSelectedIndex((index) => (index + 1) % movies.length)
    }, 5000)

    return () => clearTimeout(timer)
  }, [selectedIndex, isPaused, movies.length])

  const movie = movies[selectedIndex]
  const backdrop = imageUrl(movie.backdrop_path, 'original')
  const year = movie.release_date ? movie.release_date.slice(0, 4) : null
  const genres = (movie.genre_ids ?? [])
    .map((id) => genreData?.genres.find((genre) => genre.id === id)?.name)
    .filter(Boolean)
    .slice(0, 3)

  return (
    <section
      className={styles.hero}
      aria-label="Featured movies"
      onFocus={(event) => {
        // Pause only for keyboard users, not after a mouse click
        if (event.target.matches(':focus-visible')) setIsPaused(true)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false)
        }
      }}
    >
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
