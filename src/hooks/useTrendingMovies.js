import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { getTrendingMovies } from '../api/movies'

export function useTrendingMovies(period, page) {
  return useQuery({
    queryKey: ['movies', 'trending', period, page],
    queryFn: () => getTrendingMovies(period, page),
    placeholderData: keepPreviousData,
  })
}
