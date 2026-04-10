import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { TimeTravelProvider } from './context/TimeTravelContext.jsx'
import { PreferencesProvider } from './context/PreferencesContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PreferencesProvider>
      <AuthProvider>
        <TimeTravelProvider>
          <App />
        </TimeTravelProvider>
      </AuthProvider>
    </PreferencesProvider>
  </StrictMode>,
)
