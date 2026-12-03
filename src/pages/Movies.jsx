import { Link, useSearchParams } from 'react-router-dom'

import { useExploreMovies } from '../hooks/useExploreMovies'
import SearchBar from '../components/SearchBar'
import MovieFilters from '../components/MovieFilters'
import MovieGrid from '../components/MovieGrid'
import LoadingGrid from '../components/LoadingGrid'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import Pagination from '../components/Pagination'
import styles from './Movies.module.css'

export default function Movies() {
  const [searchParams, setSearchParams] = useSearchParams()

  // Everything the page shows is read from the URL
  const filters = {
    q: searchParams.get('q') ?? '',
    genre: searchParams.get('genre') ?? '',
    year: searchParams.get('year') ?? '',
    sort: searchParams.get('sort') ?? 'popularity.desc',
    page: Number(searchParams.get('page')) || 1,
  }
  const isSearching = filters.q !== ''

  const { data, isPending, isError, isPlaceholderData, refetch } =
    useExploreMovies(filters)

  // Writes changes back to the URL; any change except the page itself
  // sends the user back to page 1
  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams)

    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    if (!('page' in changes)) next.delete('page')

    setSearchParams(next)
  }

  const goToPage = (page) => {
    updateParams({ page: page > 1 ? String(page) : '' })
    window.scrollTo({ top: 0 })
  }

  const totalPages = Math.min(data?.total_pages ?? 0, 500)
  const hasFilters =
    isSearching || filters.genre || filters.year || searchParams.has('sort')

  return (
    <section>
      <header className={styles.header}>
        <h1 className={styles.title}>Explore</h1>
        {data && (
          <p className={styles.count}>
            {data.total_results.toLocaleString('en')}{' '}
            {data.total_results === 1 ? 'movie' : 'movies'}
          </p>
        )}
      </header>

      <div className={styles.toolbar}>
        <SearchBar
          key={filters.q}
          initialValue={filters.q}
          onSearch={(q) => updateParams({ q })}
        />
        <MovieFilters
          genre={filters.genre}
          year={filters.year}
          sort={filters.sort}
          isSearching={isSearching}
          onChange={updateParams}
        />
      </div>

      {isSearching && (
        <p className={styles.note}>
          Showing results for "{filters.q}". Genre and sort apply when you
          browse without a search term.
        </p>
      )}

      {isPending && <LoadingGrid />}

      {isError && <ErrorMessage onRetry={() => refetch()} />}

      {data && data.results.length === 0 && (
        <EmptyState
          title="No movies found"
          message="Try a different title, or change the filters."
        >
          <Link to="/movies" className={styles.clear}>
            Clear search and filters
          </Link>
        </EmptyState>
      )}

      {data && data.results.length > 0 && (
        <div className={isPlaceholderData ? styles.updating : undefined}>
          <MovieGrid movies={data.results} />
          <Pagination
            page={filters.page}
            totalPages={totalPages}
            onPageChange={goToPage}
          />
        </div>
      )}

      {hasFilters && data?.results.length > 0 && (
        <p className={styles.reset}>
          <Link to="/movies">Clear search and filters</Link>
        </p>
      )}
    </section>
  )
}
