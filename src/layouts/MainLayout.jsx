import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import styles from './MainLayout.module.css'

export default function MainLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className={styles.layout}>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>

      <Navbar transparent={isHome} />

      <main id="main" className={isHome ? styles.mainFull : styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
