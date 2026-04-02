import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TypingSpeedTester from './TypingSpeedTester.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TypingSpeedTester />
  </StrictMode>,
)
