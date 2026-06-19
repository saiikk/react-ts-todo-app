import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Test from './tests/Test.tsx'
import ProfileScreen from './tests/ProfileScreen.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProfileScreen />
  </StrictMode>,
)
