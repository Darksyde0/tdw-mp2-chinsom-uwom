import { usePopularMovies } from '../hooks/usePopularMovies'
import MovieGrid from '../components/MovieGrid'
import LoadingGrid from '../components/LoadingGrid'
import ErrorMessage from '../components/ErrorMessage'
import styles from './Home.module.css'

export default function Home() {
  const { data, isPending, isError, refetch } = usePopularMovies()

  return (
    <section>
      <h1 className={styles.heading}>Popular movies</h1>

      {isPending && <LoadingGrid />}

      {isError && <ErrorMessage onRetry={() => refetch()} />}

      {data && <MovieGrid movies={data.results} />}
    </section>
  )
}
