import { Link } from 'react-router-dom'
import styles from './About.module.css'

const FEATURES = [
  {
    title: 'Discover',
    text: 'A featured carousel of popular movies on the home page, plus what is trending today and this week.',
  },
  {
    title: 'Explore',
    text: 'Search by title, or browse by genre, year and rating. Every filter is kept in the address, so a link brings back the same results.',
  },
  {
    title: 'Details',
    text: 'Synopsis, runtime, genres, cast and the official trailer for every movie.',
  },
  {
    title: 'Watchlist',
    text: 'Save movies for later. The list is kept in this browser, with no account needed.',
  },
]

const TECHNOLOGIES = [
  ['React and Vite', 'Interface and build'],
  ['React Router', 'Pages and URL state'],
  ['TanStack Query', 'Fetching and caching movie data'],
  ['Context and useReducer', 'The watchlist'],
  ['CSS Modules', 'Component styles and design tokens'],
  [
    'Cloudflare Pages Functions',
    'A small server that keeps the TMDB key secret',
  ],
  ['Vitest and GitHub Actions', 'Tests and automatic deployment'],
]

export default function About() {
  return (
    <article className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>About WatchMan</h1>
        <p className={styles.lead}>
          WatchMan is a place to find your next movie. It shows real, up-to-date
          information about films: what is popular, what people are watching
          right now, and the details of any title you look up.
        </p>
        <p className={styles.note}>
          WatchMan is a discovery app, not a streaming service. You can watch
          trailers here, but not full movies.
        </p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.heading}>What you can do</h2>
        <ul className={styles.features}>
          {FEATURES.map((feature) => (
            <li key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </li>
          ))}
        </ul>
        <Link to="/movies" className={styles.button}>
          Start exploring
        </Link>
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>The project</h2>
        <p className={styles.text}>
          WatchMan was built for the Module 2 mini project of Tecnologias de
          Desenvolvimento Web (TDW), part of the Master&apos;s in Communication
          and Web Technologies at the University of Aveiro, in the 2026/2027
          academic year.
        </p>
        <dl className={styles.stack}>
          {TECHNOLOGIES.map(([name, use]) => (
            <div key={name} className={styles.row}>
              <dt>{name}</dt>
              <dd>{use}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Data source</h2>
        <div className={styles.attribution}>
          <a
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noreferrer"
            className={styles.tmdbLogo}
          >
            <img src="/tmdb-logo.svg" alt="The Movie Database (TMDB)" />
          </a>
          <p className={styles.text}>
            All movie information and images come from{' '}
            <a
              href="https://www.themoviedb.org"
              target="_blank"
              rel="noreferrer"
            >
              The Movie Database (TMDB)
            </a>
            . This product uses the TMDB API but is not endorsed or certified by
            TMDB.
          </p>
        </div>
      </section>
    </article>
  )
}
