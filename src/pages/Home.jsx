import { usePopularMovies } from '../hooks/usePopularMovies'

export default function Home() {
  const { data, isPending, isError, error, refetch } = usePopularMovies()

  if (isPending) {
    return <p role="status">Loading movies...</p>
  }

  if (isError) {
    return (
      <section>
        <p role="alert">{error.message}</p>
        <button onClick={() => refetch()}>Try again</button>
      </section>
    )
  }

  return (
    <section>
      <h1>Discover your next favourite movie</h1>
      <p>Discover. Explore. Watch.</p>

      <h2>Popular Movies</h2>

      <ul>
        {data.results.map((movie) => (
          <li key={movie.id}>
            {movie.title} — {movie.vote_average.toFixed(1)}
          </li>
        ))}
      </ul>
    </section>
  )
}
