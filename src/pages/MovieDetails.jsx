import { lazy, Suspense, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Play, Star } from 'lucide-react'

import { useMovieDetails } from '../hooks/useMovieDetails'
import CastList from '../components/CastList'
import WatchlistButton from '../components/WatchlistButton'
import FavouriteButton from '../components/FavouriteButton'
import ErrorBoundary from '../components/ErrorBoundary'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import { imageUrl } from '../utils/imageUrl'
import { formatRating } from '../utils/formatRating'
import { formatRuntime } from '../utils/formatRuntime'
import { findTrailer } from '../utils/findTrailer'
import styles from './MovieDetails.module.css'

// The trailer player is only downloaded the first time someone opens it
const TrailerModal = lazy(() => import('../components/TrailerModal'))

export default function MovieDetails() {
  const { id } = useParams()
  const {
    data: movie,
    isPending,
    isError,
    error,
    refetch,
  } = useMovieDetails(id)
  const [isTrailerOpen, setIsTrailerOpen] = useState(false)

  if (isPending) {
    return (
      <div className={styles.page} aria-busy="true">
        <div className={styles.backdropPlaceholder} />
        <p className={styles.loading} role="status">
          Loading movie...
        </p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className={styles.container}>
        {error.status === 404 || error.status === 400 ? (
          <EmptyState
            title="Movie not found"
            message="This movie does not exist on TMDB, or the link is wrong."
          >
            <Link to="/movies" className={styles.primaryButton}>
              Explore movies
            </Link>
          </EmptyState>
        ) : (
          <ErrorMessage
            message="This movie could not be loaded. Check your connection and try again."
            onRetry={() => refetch()}
          />
        )}
      </div>
    )
  }

  const backdrop = imageUrl(movie.backdrop_path, 'original')
  const poster = imageUrl(movie.poster_path, 'w500')
  const year = movie.release_date ? movie.release_date.slice(0, 4) : null
  const runtime = formatRuntime(movie.runtime)
  const trailer = findTrailer(movie.videos?.results)
  const cast = (movie.credits?.cast ?? []).slice(0, 15)

  return (
    <article className={styles.page}>
      <div className={styles.backdrop}>
        {backdrop && <img src={backdrop} alt="" />}
      </div>

      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.poster}>
            {poster ? (
              <img src={poster} alt={`${movie.title} poster`} />
            ) : (
              <span>{movie.title}</span>
            )}
          </div>

          <div className={styles.info}>
            <h1 className={styles.title}>{movie.title}</h1>
            {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}

            <p className={styles.meta}>
              <span className={styles.rating}>
                {movie.vote_count > 0 ? (
                  <>
                    <Star size={14} aria-hidden="true" />
                    {formatRating(movie.vote_average)}
                    <span className={styles.votes}>
                      ({movie.vote_count.toLocaleString('en')} votes)
                    </span>
                  </>
                ) : (
                  'Not rated'
                )}
              </span>
              {year && <span>{year}</span>}
              {runtime && <span>{runtime}</span>}
            </p>

            {movie.genres.length > 0 && (
              <ul className={styles.genres}>
                {movie.genres.map((genre) => (
                  <li key={genre.id}>{genre.name}</li>
                ))}
              </ul>
            )}

            <p className={styles.overview}>
              {movie.overview || 'No overview available yet.'}
            </p>

            <div className={styles.actions}>
              {trailer && (
                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={() => setIsTrailerOpen(true)}
                >
                  <Play size={16} aria-hidden="true" />
                  Watch trailer
                </button>
              )}
              <WatchlistButton movie={movie} />
              <FavouriteButton movie={movie} />
            </div>
          </div>
        </div>

        {cast.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cast</h2>
            <CastList cast={cast} />
          </section>
        )}
      </div>

      {isTrailerOpen && trailer && (
        <ErrorBoundary
          fallback={
            <p className={styles.loading} role="alert">
              The trailer could not be loaded.
            </p>
          }
        >
          <Suspense fallback={null}>
            <TrailerModal
              videoKey={trailer.key}
              title={movie.title}
              onClose={() => setIsTrailerOpen(false)}
            />
          </Suspense>
        </ErrorBoundary>
      )}
    </article>
  )
}
