import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App.jsx'
import { ArticleContextProvider } from './context/ArticleContext.jsx'

createRoot(document.getElementById('root')).render(
  <ArticleContextProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </ArticleContextProvider>

)
