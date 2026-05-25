import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { initSmoothScroll } from './utils/smoothScroll'
import './index.css'
import './brand.css'
import './motion.css'

initSmoothScroll()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
