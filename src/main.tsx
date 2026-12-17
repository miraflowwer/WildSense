import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { GahmProvider } from './shared/store/store'
import { I18nProvider } from './shared/i18n/I18nProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <GahmProvider>
        <App />
      </GahmProvider>
    </I18nProvider>
  </StrictMode>,
)
