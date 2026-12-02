import { useQuery } from '@tanstack/react-query'
import { getPopularMovies } from '../api/movies'

export function usePopularMovies() {
  return useQuery({
    queryKey: ['movies', 'popular'],
    queryFn: getPopularMovies,
    staleTime: 5 * 60 * 1000,
  })
}
