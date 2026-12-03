import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { imageUrl } from '../utils/imageUrl'
import styles from './PosterCarousel.module.css'

export default function PosterCarousel({ movies, selectedIndex, onSelect }) {
  const trackRef = useRef(null)

  const showPrevious = () =>
    onSelect((selectedIndex - 1 + movies.length) % movies.length)
  const showNext = () => onSelect((selectedIndex + 1) % movies.length)

  // Keep the selected poster visible when it changes (the browser scrolls, not React)
  useEffect(() => {
    const selected = trackRef.current?.children[selectedIndex]
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    selected?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    })
  }, [selectedIndex])

  return (
    <div className={styles.carousel}>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={showPrevious}
          aria-label="Previous movie"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.arrow}
          onClick={showNext}
          aria-label="Next movie"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <ul className={styles.track} ref={trackRef}>
        {movies.map((movie, index) => {
          const poster = imageUrl(movie.poster_path, 'w342')
          const isSelected = index === selectedIndex

          return (
            <li key={movie.id}>
              <button
                type="button"
                className={`${styles.poster} ${isSelected ? styles.selected : ''}`}
                onClick={() => onSelect(index)}
                aria-pressed={isSelected}
                aria-label={`Show ${movie.title}`}
              >
                {poster ? (
                  <img src={poster} alt="" loading="lazy" />
                ) : (
                  <span>{movie.title}</span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
