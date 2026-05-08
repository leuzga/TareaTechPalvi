import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { HelpModeProvider } from '@/context/HelpModeContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelpModeProvider>
      <App />
    </HelpModeProvider>
  </StrictMode>,
)
