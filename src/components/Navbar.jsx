import { NavLink } from 'react-router-dom'
import { Clapperboard } from 'lucide-react'

import { useWatchlist } from '../hooks/useWatchlist'
import { useSession } from '../hooks/useAuth'
import styles from './Navbar.module.css'

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/movies', label: 'Explore' },
  { to: '/trending', label: 'Trending' },
  { to: '/watchlist', label: 'Watchlist' },
  { to: '/about', label: 'About' },
]

export default function Navbar({ transparent = false }) {
  const { watchlist } = useWatchlist()
  const { data: session } = useSession()

  return (
    <header
      className={`${styles.header} ${transparent ? styles.transparent : ''}`}
    >
      <nav className={styles.nav} aria-label="Main navigation">
        <NavLink to="/" className={styles.logo} aria-label="WatchMan home">
          <Clapperboard size={22} strokeWidth={2.25} aria-hidden="true" />
          <span>
            Watch<span className={styles.logoAccent}>Man</span>
          </span>
        </NavLink>

        <ul className={styles.links}>
          {navigation.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
              >
                {label}
                {to === '/watchlist' && watchlist.length > 0 && (
                  <span className={styles.count}>{watchlist.length}</span>
                )}
              </NavLink>
            </li>
          ))}

          <li>
            {session ? (
              <NavLink
                to="/account"
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
              >
                Account
              </NavLink>
            ) : (
              <NavLink to="/login" className={styles.login}>
                VIP ACCESS
              </NavLink>
            )}
          </li>
        </ul>
      </nav>
    </header>
  )
}
