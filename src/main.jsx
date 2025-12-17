import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { authService } from './services/authService';
import './index.css'
import App from './App.jsx'

authService.initDemoUsers();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
