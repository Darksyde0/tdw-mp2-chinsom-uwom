import { createContext } from 'react'

// Shared by WatchlistProvider (which fills it) and useWatchlist (which reads it)
export const WatchlistContext = createContext(null)
