import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { getExploreMovies } from '../api/movies'

export function useExploreMovies(filters) {
  return useQuery({
    queryKey: ['movies', 'explore', filters],
    queryFn: () => getExploreMovies(filters),
    placeholderData: keepPreviousData,
  })
}
