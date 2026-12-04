import { useQuery } from '@tanstack/react-query'
import { getMovieDetails } from '../api/movies'

export function useMovieDetails(id) {
  return useQuery({
    queryKey: ['movie', id],
    queryFn: () => getMovieDetails(id),
    // A movie that does not exist will not appear on a second try
    retry: (failureCount, error) => error.status !== 404 && failureCount < 2,
  })
}
