
import { useState } from 'react'
import {
  Activity, Bot, Brain, CheckCircle2, Clock3, LayoutDashboard,
  ShieldCheck, Siren, Server, LockKeyhole, ArrowUpRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

const incidents = [
  { id: 'INC-1042', service: 'Payment Service', title: 'Elevated payment latency', severity: 'Critical', status: 'Resolved', time: '10 min ago' },
  { id: 'INC-1041', service: 'Authentication', title: 'Login failures detected', severity: 'High', status: 'Investigating', time: '25 min ago' },
  { id: 'INC-1040', service: 'Notification Service', title: 'Delayed email delivery', severity: 'Medium', status: 'Resolved', time: '1 hour ago' },
  { id: 'INC-1039', service: 'API Gateway', title: 'Increased API response time', severity: 'High', status: 'Monitoring', time: '2 hours ago' },
]

const agents = [
  ['Analysis Agent', 'Analyzed incident symptoms and identified likely causes.', 'Completed'],
  ['Memory Agent', 'Retrieved similar historical incident resolutions.', 'Completed'],
  ['Recommendation Agent', 'Generated suggested remediation steps.', 'Completed'],
  ['Validation Agent', 'Checked the simulated recovery outcome.', 'Completed'],
]

const memories = [
  ['Payment latency', 'Database connection pool optimization', '92% similarity'],
  ['Authentication failures', 'Token validation and cache refresh', '87% similarity'],
  ['API response delays', 'Service load balancing and monitoring', '84% similarity'],
]

const services = [
  ['Payment Service', 'Operational'],
  ['Authentication', 'Operational'],
  ['Notification Service', 'Degraded'],
  ['API Gateway', 'Operational'],
]

const navItems = [
  ['Overview', LayoutDashboard],
  ['Incidents', Siren],
  ['Agent Activity', Bot],
  ['Historical Memory', Brain],
  ['Service Health', Activity],
]

function Metric({ icon: Icon, label, value, note }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{label}</p>
        <Icon size={19} className="text-indigo-500" />
      </div>
      <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{note}</p>
    </div>
  )
}

function Status({ value }) {
  const color = value === 'Resolved' || value === 'Operational' || value === 'Completed'
    ? 'bg-emerald-50 text-emerald-700'
    : value === 'Critical' || value === 'Degraded'
      ? 'bg-red-50 text-red-700'
      : value === 'High'
        ? 'bg-orange-50 text-orange-700'
        : 'bg-amber-50 text-amber-700'

  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${color}`}>{value}</span>
}

export default function PublicDemoPage() {
  const [active, setActive] = useState('Overview')

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-600 p-2 text-white"><ShieldCheck size={23} /></div>
            <div>
              <h1 className="text-xl font-bold">ResolveIQ</h1>
              <p className="text-xs text-slate-500">AI-Powered Incident Response</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 sm:inline-flex">PUBLIC DEMO · READ ONLY</span>
            <Link to="/login" className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
              <LockKeyhole size={15} /> Admin Login
            </Link>
          </div>
        </div>
      </header>

      <div className="border-b border-indigo-100 bg-indigo-50 px-5 py-2 text-center text-xs text-indigo-800">
        Demo environment — all incidents, metrics and activity below are illustrative sample data.
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-7 md:flex-row">
        <aside className="w-full shrink-0 md:w-60">
          <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <p className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace</p>
            <nav className="space-y-1">
              {navItems.map(([label, Icon]) => (
                <button key={label} onClick={() => setActive(label)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${active === label ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  <Icon size={18} /> {label}
                </button>
              ))}
            </nav>
            <div className="mt-5 rounded-lg bg-slate-50 p-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700"><Server size={15} /> Demo environment</div>
              <p className="mt-2 text-xs leading-5 text-slate-500">Read-only experience. No real infrastructure changes are performed.</p>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm text-indigo-600">ResolveIQ Workspace</p>
              <h2 className="mt-1 text-2xl font-bold">{active}</h2>
              <p className="mt-1 text-sm text-slate-500">Explore the incident response platform demo.</p>
            </div>
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">Sample data</span>
          </div>

          {active === 'Overview' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Metric icon={Siren} label="Total Incidents" value="128" note="Illustrative demo total" />
                <Metric icon={CheckCircle2} label="Resolved" value="109" note="Sample resolved incidents" />
                <Metric icon={Clock3} label="Avg. Resolution" value="18.4 min" note="Illustrative average" />
                <Metric icon={Activity} label="Resolution Rate" value="85.2%" note="Based on sample figures" />
              </div>
              <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">Recent Incidents</h3>
                  <button onClick={() => setActive('Incidents')} className="text-sm text-indigo-600">View all <ArrowUpRight className="inline" size={14} /></button>
                </div>
                <IncidentTable />
              </section>
              <section className="mt-6 grid gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="font-semibold">AI Agent Workflow</h3>
                  <p className="mt-2 text-sm text-slate-500">Specialized agents collaborate to analyze and validate incident responses.</p>
                  <div className="mt-4 space-y-3">
                    {agents.map(([name, description, status]) => <div key={name} className="flex items-center justify-between gap-3 text-sm"><div><p className="font-medium">{name}</p><p className="text-xs text-slate-500">{description}</p></div><Status value={status} /></div>)}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="font-semibold">Platform Capabilities</h3>
                  <div className="mt-4 space-y-3 text-sm text-slate-600">
                    <p>✓ Multi-agent incident analysis</p>
                    <p>✓ Historical resolution memory</p>
                    <p>✓ AI-generated recommendations</p>
                    <p>✓ Simulated remediation validation</p>
                    <p>✓ Incident monitoring dashboard</p>
                  </div>
                </div>
              </section>
            </>
          )}

          {active === 'Incidents' && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 font-semibold">Sample Incident Records</h3>
              <IncidentTable />
            </section>
          )}

          {active === 'Agent Activity' && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-semibold">AI Agent Execution Workflow</h3>
              <p className="mt-1 text-sm text-slate-500">Illustrative activity from a sample incident.</p>
              <div className="mt-5 space-y-5">
                {agents.map(([name, description, status], index) => (
                  <div key={name} className="flex gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600"><Bot size={18} /></div>
                    <div className="flex-1 border-b border-slate-100 pb-4">
                      <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-medium">{index + 1}. {name}</p><Status value={status} /></div>
                      <p className="mt-1 text-sm text-slate-500">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {active === 'Historical Memory' && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-semibold">Historical Resolution Memory</h3>
              <p className="mt-1 text-sm text-slate-500">Examples of how past resolutions can inform future recommendations.</p>
              <div className="mt-5 space-y-3">
                {memories.map(([title, resolution, similarity]) => (
                  <div key={title} className="rounded-lg border border-slate-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold">{title}</p><span className="text-xs text-indigo-600">{similarity}</span></div>
                    <p className="mt-2 text-sm text-slate-600">Suggested resolution: {resolution}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {active === 'Service Health' && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-semibold">Sample Service Health</h3>
              <p className="mt-1 text-sm text-slate-500">Illustrative service status — not live monitoring.</p>
              <div className="mt-5 space-y-3">
                {services.map(([name, status]) => (
                  <div key={name} className="flex items-center justify-between rounded-lg border border-slate-100 p-4">
                    <div className="flex items-center gap-3"><Server size={18} className="text-slate-400" /><span className="text-sm font-medium">{name}</span></div>
                    <Status value={status} />
                  </div>
                ))}
              </div>
            </section>
          )}

          <p className="mt-6 text-center text-xs text-slate-400">ResolveIQ · Public read-only demo · Sample data only</p>
        </main>
      </div>
    </div>
  )
}

function IncidentTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead><tr className="border-b border-slate-100 text-xs text-slate-500"><th className="py-3">Incident</th><th>Service</th><th>Severity</th><th>Status</th><th>Updated</th></tr></thead>
        <tbody>
          {incidents.map(item => (
            <tr key={item.id} className="border-b border-slate-50">
              <td className="py-4"><p className="font-medium">{item.id}</p><p className="text-xs text-slate-500">{item.title}</p></td>
              <td>{item.service}</td><td><Status value={item.severity} /></td><td><Status value={item.status} /></td><td className="text-xs text-slate-500">{item.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
