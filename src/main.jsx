import './data/devFixtures.js' // must run before components read content (dev only)
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './site.css'
import './motion.css'
import './interactions.css'
import './scrollbar.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
