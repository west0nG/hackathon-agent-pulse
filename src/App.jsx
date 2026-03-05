import { createContext, useContext, useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import SetupPage from './pages/SetupPage'
import DashboardPage from './pages/DashboardPage'
import AgentRunPage from './pages/AgentRunPage'
import ReportPage from './pages/ReportPage'
import HistoryPage from './pages/HistoryPage'
import { MOCK_PAST_REPORTS } from './data/mockData'

export const AppContext = createContext(null)

export function useAppContext() {
  return useContext(AppContext)
}

function AppProvider({ children }) {
  const [config, setConfigState] = useState(null)
  const [pastReports] = useState(MOCK_PAST_REPORTS)

  useEffect(() => {
    const saved = localStorage.getItem('pulse_config')
    if (saved) {
      try {
        setConfigState(JSON.parse(saved))
      } catch {
        // ignore
      }
    }
  }, [])

  function setConfig(cfg) {
    setConfigState(cfg)
    localStorage.setItem('pulse_config', JSON.stringify(cfg))
  }

  return (
    <AppContext.Provider value={{ config, setConfig, pastReports }}>
      {children}
    </AppContext.Provider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/setup" element={<SetupPage />} />
          <Route path="/" element={<DashboardPage />} />
          <Route path="/run" element={<AgentRunPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  )
}
