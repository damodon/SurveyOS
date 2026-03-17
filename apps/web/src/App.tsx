import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth.js'
import Layout from './components/Layout.js'
import Login from './pages/Login.js'
import Dashboard from './pages/Dashboard.js'
import Forms from './pages/Forms.js'
import FormBuilder from './pages/FormBuilder.js'
import Campaigns from './pages/Campaigns.js'
import CampaignNew from './pages/CampaignNew.js'
import Analytics from './pages/Analytics.js'
import Responses from './pages/Responses.js'
import Settings from './pages/Settings.js'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--text3)' }}>Loading…</div>
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="forms" element={<Forms />} />
          <Route path="forms/:id" element={<FormBuilder />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="campaigns/new" element={<CampaignNew />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="responses" element={<Responses />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
