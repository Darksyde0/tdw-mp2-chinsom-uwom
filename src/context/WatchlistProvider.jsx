import { useEffect, useReducer } from 'react'
import { WatchlistContext } from './WatchlistContext'
import { watchlistReducer } from './watchlistReducer'

const STORAGE_KEY = 'watchman-watchlist'

// Reads the saved list once, when the app starts. Broken or missing data
// gives an empty list instead of crashing the app.
function loadWatchlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function WatchlistProvider({ children }) {
  const [watchlist, dispatch] = useReducer(watchlistReducer, [], loadWatchlist)

  // Save the list again whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist))
  }, [watchlist])

  return (
    <WatchlistContext value={{ watchlist, dispatch }}>
      {children}
    </WatchlistContext>
  )
}
