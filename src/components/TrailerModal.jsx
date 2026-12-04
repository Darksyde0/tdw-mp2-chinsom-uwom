import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import styles from './TrailerModal.module.css'

export default function TrailerModal({ videoKey, title, onClose }) {
  const dialogRef = useRef(null)

  // Open the native <dialog> as a modal: it traps focus and closes on Esc
  useEffect(() => {
    dialogRef.current.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={`${title} trailer`}
      onClose={onClose}
      onClick={(event) => {
        // A click on the dark area outside the video closes it
        if (event.target === dialogRef.current) dialogRef.current.close()
      }}
    >
      <button
        type="button"
        className={styles.close}
        onClick={() => dialogRef.current.close()}
        aria-label="Close trailer"
      >
        <X size={20} aria-hidden="true" />
      </button>

      <div className={styles.player}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
          title={`${title} trailer`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    </dialog>
  )
}
