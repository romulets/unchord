import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ReworkApp } from './components/rework/ReworkApp.tsx'

const isRework = window.location.pathname.replace(/\/+$/, '').endsWith('/rework')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isRework ? <ReworkApp /> : <App />}
  </StrictMode>,
)
