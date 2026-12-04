import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export const sessionKey = ['session']

// Who is logged in right now (null when nobody is).
// Supabase reads the session from localStorage, so this is instant.
export function useSession() {
  return useQuery({
    queryKey: sessionKey,
    queryFn: async () => {
      const { data, error } = await supabase.auth.getSession()
      if (error) throw error
      return data.session
    },
    staleTime: Infinity,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ email, password }) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) throw error
      return data.session
    },
    onSuccess: (session) => queryClient.setQueryData(sessionKey, session),
  })
}

export function useRegister() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ email, password }) => {
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) throw error
      // With "Confirm email" off, Supabase logs the new user in straight away
      if (!data.session) {
        throw new Error('Account created. Check your email to confirm it.')
      }
      return data.session
    },
    onSuccess: (session) => queryClient.setQueryData(sessionKey, session),
  })
}

export function useLogout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.setQueryData(sessionKey, null)
      // Forget the previous user's favourites
      queryClient.removeQueries({ queryKey: ['favourites'] })
    },
  })
}
