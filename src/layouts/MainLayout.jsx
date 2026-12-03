import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import styles from './MainLayout.module.css'

export default function MainLayout() {
  return (
    <div className={styles.layout}>
      <Navbar />

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <p>WatchMan — Discover. Explore. Watch.</p>
        <p>TDW Module 2 · University of Aveiro</p>
      </footer>
    </div>
  )
}
