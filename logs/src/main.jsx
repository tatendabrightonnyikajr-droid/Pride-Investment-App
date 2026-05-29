import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App";//matching the filename


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
