import { StrictMode, useEffect } from 'react'
import { BrowserRouter } from 'react-router'
import { createRoot } from 'react-dom/client'
import { App } from './App.jsx'
import { Toaster } from 'react-hot-toast'
import './index.css'

function AppWrapper() {
  useEffect(() => {
    // user select none
    document.body.style.userSelect = 'none'
    document.querySelectorAll('img, a, button').forEach(el => {
      el.setAttribute('draggable', 'false')
    })
  }, [])
  return (
    <BrowserRouter>
      <App />
      <Toaster position="top-right" reverseOrder={false} />
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppWrapper />
  </StrictMode>
)
