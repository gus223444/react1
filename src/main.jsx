import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MyProvider } from "./context/MyProvider.jsx";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyProvider>
      <App />
    </MyProvider>
  </StrictMode>
)
