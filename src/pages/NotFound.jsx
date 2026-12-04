import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <EmptyState
      title="This page doesn't exist"
      message="The address might be mistyped, or the page has moved."
    >
      <Link to="/" className={styles.button}>
        Back to home
      </Link>
    </EmptyState>
  )
}
