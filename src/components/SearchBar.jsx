import { useState } from 'react'
import { Search } from 'lucide-react'
import styles from './SearchBar.module.css'

export default function SearchBar({ initialValue, onSearch }) {
  const [text, setText] = useState(initialValue)

  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch(text.trim())
  }

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <Search size={18} className={styles.icon} aria-hidden="true" />
      <label htmlFor="movie-search" className={styles.label}>
        Search movies
      </label>
      <input
        id="movie-search"
        className={styles.input}
        type="search"
        placeholder="Search by title"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </form>
  )
}
