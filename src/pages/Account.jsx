import { Link, useNavigate } from 'react-router-dom'

import { useLogout, useSession } from '../hooks/useAuth'
import { useFavourites } from '../hooks/useFavourites'
import MovieGrid from '../components/MovieGrid'
import LoadingGrid from '../components/LoadingGrid'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import styles from './Account.module.css'

export default function Account() {
  const { data: session } = useSession()
  const favourites = useFavourites()
  const logout = useLogout()
  const navigate = useNavigate()

  const handleLogout = () =>
    logout.mutate(undefined, { onSuccess: () => navigate('/') })

  return (
    <section>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Your account</h1>
          <p className={styles.email}>{session.user.email}</p>
        </div>
        <button
          type="button"
          className={styles.logout}
          onClick={handleLogout}
          disabled={logout.isPending}
        >
          Log out
        </button>
      </header>

      <h2 className={styles.heading}>Favourites</h2>

      {favourites.isPending && <LoadingGrid />}

      {favourites.isError && (
        <ErrorMessage onRetry={() => favourites.refetch()} />
      )}

      {favourites.isSuccess && favourites.data.length === 0 && (
        <EmptyState
          title="No favourites yet"
          message="Open any movie and press Add to favourites. It will show up here on every device you log in from."
        >
          <Link to="/movies" className={styles.button}>
            Explore movies
          </Link>
        </EmptyState>
      )}

      {favourites.isSuccess && favourites.data.length > 0 && (
        <MovieGrid movies={favourites.data} />
      )}
    </section>
  )
}
