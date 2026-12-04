import { useSearchParams } from 'react-router-dom'

import { useTrendingMovies } from '../hooks/useTrendingMovies'
import Tabs from '../components/Tabs'
import MovieGrid from '../components/MovieGrid'
import LoadingGrid from '../components/LoadingGrid'
import ErrorMessage from '../components/ErrorMessage'
import Pagination from '../components/Pagination'
import styles from './Trending.module.css'

export default function Trending() {
  const [searchParams, setSearchParams] = useSearchParams()

  // The period and page live in the URL, e.g. /trending?period=day&page=2
  const period = searchParams.get('period') === 'day' ? 'day' : 'week'
  const page = Number(searchParams.get('page')) || 1

  const { data, isPending, isError, isPlaceholderData, refetch } =
    useTrendingMovies(period, page)

  const changePeriod = (next) => setSearchParams({ period: next })

  const goToPage = (next) => {
    setSearchParams(next > 1 ? { period, page: String(next) } : { period })
    window.scrollTo({ top: 0 })
  }

  const totalPages = Math.min(data?.total_pages ?? 0, 500)

  return (
    <section>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Trending</h1>
          <p className={styles.subtitle}>
            {period === 'day'
              ? 'The movies people are watching today.'
              : 'The movies people are watching this week.'}
          </p>
        </div>

        <Tabs value={period} onChange={changePeriod} label="Trending period">
          <Tabs.Tab value="day">Today</Tabs.Tab>
          <Tabs.Tab value="week">This week</Tabs.Tab>
        </Tabs>
      </header>

      {isPending && <LoadingGrid />}

      {isError && <ErrorMessage onRetry={() => refetch()} />}

      {data && (
        <div className={isPlaceholderData ? styles.updating : undefined}>
          <MovieGrid movies={data.results} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={goToPage}
          />
        </div>
      )}
    </section>
  )
}
