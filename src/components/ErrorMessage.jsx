import styles from './ErrorMessage.module.css'

export default function ErrorMessage({
  title = 'Something went wrong',
  message = 'The movies could not be loaded. Check your connection and try again.',
  onRetry,
}) {
  return (
    <div className={styles.box} role="alert">
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button type="button" className={styles.button} onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}
