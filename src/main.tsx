import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from '@/components/theme-provider.tsx'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import AppEditor from '@/components/projects/new.tsx'
const queryClient = new QueryClient()

const projectId = "019a48ef-05f0-74ab-a074-9241573c130e"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    < QueryClientProvider client={queryClient} >
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <AppEditor isNew />
    <ReactQueryDevtools initialIsOpen={false} />
  </ThemeProvider>
    </QueryClientProvider >
  </StrictMode>,
)





