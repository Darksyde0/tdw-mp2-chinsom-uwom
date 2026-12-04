import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import App from './App.jsx'
import WatchlistProvider from './context/WatchlistProvider'
import { supabase } from './lib/supabase'
import { sessionKey } from './hooks/useAuth'
import './index.css'

const queryClient = new QueryClient()

// Keep the cached session in sync when Supabase logs in, logs out
// or refreshes the token (also across browser tabs)
supabase.auth.onAuthStateChange((_event, session) => {
  queryClient.setQueryData(sessionKey, session)
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <WatchlistProvider>
          <App />
        </WatchlistProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
