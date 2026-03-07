import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NavBar from './Container/NavBar'
import Hero from './Container/Hero'
import Solution from './Container/Solution'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NavBar />
    <Hero />
    <Solution />
  </StrictMode>,
)
