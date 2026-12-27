
import { Route, Routes, Navigate, Outlet, Link } from 'react-router-dom'
import Layout from './components/Layout'
import AgentsPage from './pages/AgentsPage'
import IncidentListPage from './pages/IncidentListPage'
import IncidentSubmitPage from './pages/IncidentSubmitPage'
import IncidentWorkspace from './pages/incident/IncidentWorkspace'
import MemoryPage from './pages/MemoryPage'
import OverviewPage from './pages/OverviewPage'
import LoginPage from './pages/LoginPage'
import PublicDemoPage from './pages/PublicDemoPage'

function PublicHome() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface-0 px-6 text-center">
      <div className="max-w-3xl">
        <h1 className="text-5xl font-bold tracking-tight">
          ResolveIQ
        </h1>

        <p className="mt-4 text-xl text-ink-2">
          Intelligent AI-Powered Incident Response Platform
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-ink-3">
          Detect, analyze, and respond to incidents with intelligent
          AI agents, historical memory, and guided remediation.
        </p>

        <Link
          to="/login"
          className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-white hover:opacity-90"
        >
          Admin / Judge Login
        </Link>

        <p className="mt-6 text-sm text-ink-3">
          Authorized users only. Contact the administrator for access.
        </p>
      </div>
    </main>
  )
}

function ProtectedRoute() {
  const token = sessionStorage.getItem('resolveiq_token')
  return token ? <Outlet /> : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicDemoPage />} />
      <Route path="/demo" element={<PublicDemoPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<OverviewPage />} />
          <Route path="incidents" element={<IncidentListPage />} />
          <Route path="incidents/new" element={<IncidentSubmitPage />} />
          <Route path="incidents/:id" element={<IncidentWorkspace />} />
          <Route path="memory" element={<MemoryPage />} />
          <Route path="agents" element={<AgentsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
