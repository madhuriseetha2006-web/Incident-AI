import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Bot, Brain, CirclePlus, FlaskConical, LayoutDashboard, ListChecks, ShieldCheck, LogOut } from 'lucide-react'
import { api } from '../api/client'
import { useApi } from '../lib/useApi'

const NAV = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/incidents', label: 'Incidents', icon: ListChecks, end: true },
  { to: '/dashboard/incidents/new', label: 'Report incident', icon: CirclePlus },
  { to: '/dashboard/memory', label: 'Historical memory', icon: Brain },
  { to: '/dashboard/agents', label: 'Agent activity', icon: Bot },
]

function SystemStatus() {
  const { data, error } = useApi(() => api.health(), [])
  if (error) return <div className="text-xs text-critical">Backend unreachable</div>
  if (!data) return <div className="text-xs text-ink-3">Checking backend…</div>
  const llm = data.llm
  return (
    <div className="space-y-1.5 text-xs text-ink-3">
      <div className="flex items-center gap-1.5" title={llm.note || ''}>
        <span className={`h-2 w-2 rounded-full ${llm.active === 'mock' ? 'bg-warning' : 'bg-good'}`} aria-hidden />
        LLM: <span className="text-ink-2">{llm.active === 'mock' ? 'MOCK mode' : llm.active}</span>
      </div>
      <div className="flex items-center gap-1.5" title={data.memory.degraded_reason || ''}>
        <span className={`h-2 w-2 rounded-full ${data.memory.degraded ? 'bg-serious' : 'bg-good'}`} aria-hidden />
        Memory: <span className="text-ink-2">{data.memory.vector_backend === 'hindsight' ? `Hindsight · ${data.memory.hindsight?.bank}` : data.memory.vector_backend} · {data.memory.sqlite_active_records} records</span>
      </div>
      <div className="flex items-center gap-1.5 text-warning">
        <FlaskConical size={12} aria-hidden /> Simulation-only remediation
      </div>
    </div>
  )
}

export default function Layout() {
    const navigate = useNavigate()

  function handleLogout() {
    sessionStorage.removeItem('resolveiq_token')
    navigate('/login', { replace: true })
  }
  return (
    <div className="flex min-h-full">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-line bg-surface-1 md:flex">
        <div className="flex items-center gap-2 px-5 py-5">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent/15 text-accent">
            <ShieldCheck size={18} aria-hidden />
          </div>
          <div>
            <div className="font-semibold leading-tight">ResolveIQ</div>
            <div className="text-[11px] text-ink-3">Incident response · AIOps</div>
          </div>
        </div>
        <nav className="flex-1 space-y-0.5 px-3" aria-label="Main">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${isActive
                  ? 'bg-accent/15 font-medium text-[#7db6f5]' : 'text-ink-2 hover:bg-surface-2 hover:text-ink-1'}`}
            >
              <Icon size={16} aria-hidden /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-line px-5 py-4"><SystemStatus /></div>
        <button
  onClick={handleLogout}
  className="mx-4 mb-5 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-2 hover:bg-surface-2 hover:text-critical"
>
  <LogOut size={16} />
  Logout
</button>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <nav className="flex gap-1 overflow-x-auto border-b border-line bg-surface-1 px-3 py-2 md:hidden" aria-label="Main mobile">
          {NAV.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `whitespace-nowrap rounded-md px-3 py-1.5 text-sm ${isActive ? 'bg-accent/15 text-[#7db6f5]' : 'text-ink-2'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
