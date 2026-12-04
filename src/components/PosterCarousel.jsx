import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { imageUrl } from '../utils/imageUrl'
import styles from './PosterCarousel.module.css'

export default function PosterCarousel({ movies, selectedIndex, onSelect }) {
  const trackRef = useRef(null)

  const showPrevious = () =>
    onSelect((selectedIndex - 1 + movies.length) % movies.length)
  const showNext = () => onSelect((selectedIndex + 1) % movies.length)

  // Centre the selected poster by scrolling the strip sideways only.
  // (scrollIntoView also scrolled the whole page back up to the hero.)
  useEffect(() => {
    const track = trackRef.current
    const selected = track?.children[selectedIndex]
    if (!selected) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const trackBox = track.getBoundingClientRect()
    const posterBox = selected.getBoundingClientRect()

    track.scrollTo({
      left:
        track.scrollLeft +
        (posterBox.left - trackBox.left) -
        (trackBox.width - posterBox.width) / 2,
      behavior: reduceMotion ? 'auto' : 'smooth',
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
