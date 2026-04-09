import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react'
import AppProvider from './assets/Components/AppContext.jsx'

createRoot(document.getElementById('root')).render(

  <AppProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </AppProvider>
)
