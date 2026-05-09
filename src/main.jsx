/**
 * main.jsx
 * Miscellaneous: Entry point for the React application.
 * Initializes React strict mode and renders the App component to the root DOM element.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
