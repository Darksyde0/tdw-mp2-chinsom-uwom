import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import styles from './MainLayout.module.css'

export default function MainLayout() {
  const { pathname } = useLocation()
  // Home and movie pages start with a big image under a transparent navbar
  const hasHero = pathname === '/' || pathname.startsWith('/movies/')

  return (
    <div className={styles.layout}>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>

      <Navbar transparent={hasHero} />

      <main id="main" className={hasHero ? styles.mainFull : styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
