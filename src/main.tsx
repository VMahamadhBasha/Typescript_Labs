import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Test from './Test/Lab5.tsx'
import Datatype from './Test/Datatypes.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  
    <App/>
  </StrictMode>,
)
