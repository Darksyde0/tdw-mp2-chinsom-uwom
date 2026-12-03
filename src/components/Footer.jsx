import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.brand}>
            Watch<span className={styles.brandAccent}>Man</span>
          </p>
          <p className={styles.tagline}>Discover. Explore. Watch.</p>
        </div>

        <p className={styles.attribution}>
          Movie data and images from{' '}
          <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer">
            TMDB
          </a>
          . This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>

        <p className={styles.credit}>
          <Link to="/about">About this project</Link>
          <span>TDW Module 2, University of Aveiro</span>
        </p>
      </div>
    </footer>
  )
}
