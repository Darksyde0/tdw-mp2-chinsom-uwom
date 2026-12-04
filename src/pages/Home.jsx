import { usePopularMovies } from '../hooks/usePopularMovies'
import HeroCarousel from '../components/HeroCarousel'
import MovieGrid from '../components/MovieGrid'
import LoadingGrid from '../components/LoadingGrid'
import ErrorMessage from '../components/ErrorMessage'
import styles from './Home.module.css'

export default function Home() {
  const { data, isPending, isError, refetch } = usePopularMovies()

  if (isPending) {
    return (
      <>
        <div className={styles.heroPlaceholder} />
        <div className={styles.section}>
          <LoadingGrid />
        </div>
      </>
    )
  }

  if (isError) {
    return (
      <div className={styles.section}>
        <ErrorMessage onRetry={() => refetch()} />
      </div>
    )
  }

  const featured = data.results
    .filter((movie) => movie.backdrop_path)
    .slice(0, 10)

  return (
    <>
      {featured.length > 0 && <HeroCarousel movies={featured} />}

      <div className={styles.lightBand}>
        <section className={styles.section}>
          <h2 className={styles.heading}>Popular movies</h2>
          <MovieGrid movies={data.results} />
        </section>
      </div>
    </>
  )
}
