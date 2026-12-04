import { useContext } from 'react'
import { WatchlistContext } from '../context/WatchlistContext'

export function useWatchlist() {
  return useContext(WatchlistContext)
}
