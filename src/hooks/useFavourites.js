import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addFavourite, getFavourites, removeFavourite } from '../api/favourites'
import { useSession } from './useAuth'

// The user id is part of the key, so two accounts never share a cache
function useFavouritesKey() {
  const { data: session } = useSession()
  return ['favourites', session?.user.id]
}

export function useFavourites() {
  const { data: session } = useSession()
  const queryKey = useFavouritesKey()

  return useQuery({
    queryKey,
    queryFn: getFavourites,
    enabled: Boolean(session),
  })
}

export function useToggleFavourite() {
  const queryClient = useQueryClient()
  const queryKey = useFavouritesKey()

  return useMutation({
    mutationFn: ({ movie, isFavourite }) =>
      isFavourite ? removeFavourite(movie.id) : addFavourite(movie),
    // Reload the list from Supabase after every add or remove
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  })
}
