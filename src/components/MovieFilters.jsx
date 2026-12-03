import { useGenres } from '../hooks/useGenres'
import styles from './MovieFilters.module.css'

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Most popular' },
  { value: 'vote_average.desc', label: 'Top rated' },
  { value: 'primary_release_date.desc', label: 'Newest' },
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from(
  { length: currentYear - 1949 },
  (_, i) => currentYear - i,
)

export default function MovieFilters({
  genre,
  year,
  sort,
  isSearching,
  onChange,
}) {
  const { data } = useGenres()

  return (
    <div className={styles.filters}>
      <label className={styles.field}>
        <span className={styles.label}>Genre</span>
        <select
          className={styles.select}
          value={genre}
          disabled={isSearching}
          onChange={(event) => onChange({ genre: event.target.value })}
        >
          <option value="">All genres</option>
          {data?.genres.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Year</span>
        <select
          className={styles.select}
          value={year}
          onChange={(event) => onChange({ year: event.target.value })}
        >
          <option value="">Any year</option>
          {YEARS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Sort</span>
        <select
          className={styles.select}
          value={sort}
          disabled={isSearching}
          onChange={(event) => onChange({ sort: event.target.value })}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
