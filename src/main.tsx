import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles/vendor/bootstrap.min.css'
import './styles/vendor/font-awesome.min.css'
import './styles/vendor/owl.carousel.min.css'
import './styles/vendor/magnific-popup.min.css'
import './styles/vendor/loader.min.css'
import './styles/vendor/flaticon.min.css'
import './styles/brand.css'
import './styles/theme.css'
import './styles/animations.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
