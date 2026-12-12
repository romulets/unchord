import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import OldApp from './old/App.tsx'

const isOld = window.location.pathname.replace(/\/+$/, '').endsWith('/old')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isOld ? <OldApp /> : <App />}
  </StrictMode>,
)
