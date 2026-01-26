import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// احذف سطر import {BrowserRouter} لأنه لم يعد مطلوباً هنا

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)