import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App'
import './index.css'
import { ToastProvider } from './ui/toast/ToastProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <ToastProvider />
  </StrictMode>,
)
