import styles from './LoadingGrid.module.css'

export default function LoadingGrid({ count = 12 }) {
  const placeholders = Array.from({ length: count }, (_, index) => index)

  return (
    <div role="status" aria-label="Loading movies">
      <ul className={styles.grid} aria-hidden="true">
        {placeholders.map((index) => (
          <li key={index}>
            <div className={styles.poster} />
            <div className={styles.line} />
            <div className={styles.lineShort} />
          </li>
        ))}
      </ul>
    </div>
  )
}
