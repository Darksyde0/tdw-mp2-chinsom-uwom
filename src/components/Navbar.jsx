import { NavLink } from 'react-router-dom'
import {
  Clapperboard,
  Home,
  Compass,
  TrendingUp,
  Bookmark,
  Info,
} from 'lucide-react'

import styles from './Navbar.module.css'

const navigation = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/movies', label: 'Explore', icon: Compass },
  { to: '/trending', label: 'Trending', icon: TrendingUp },
  { to: '/watchlist', label: 'Watchlist', icon: Bookmark },
  { to: '/about', label: 'About', icon: Info },
]

export default function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <NavLink to="/" className={styles.logo}>
          <Clapperboard size={28} aria-hidden="true" />
          <span>
            Watch<span className={styles.logoAccent}>Man</span>
          </span>
        </NavLink>

        <div className={styles.links}>
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
            >
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
