import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './style.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (rootElement.childElementCount) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
