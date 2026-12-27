
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck, LockKeyhole, User } from 'lucide-react'
import { api } from '../api/client'

export default function LoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await api.login(username, password)

      if (!data.access_token) {
        throw new Error('Login failed. No access token received.')
      }

      sessionStorage.setItem('resolveiq_token', data.access_token)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.message ||
        'Unable to login. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-0 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-line bg-surface-1 p-8 shadow-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-accent/15 text-accent">
            <ShieldCheck size={30} />
          </div>

          <h1 className="text-2xl font-bold">ResolveIQ</h1>
          <p className="mt-2 text-sm text-ink-3">
            Secure Incident Response Platform
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Username
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-line bg-surface-0 px-3">
              <User size={17} className="text-ink-3" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                required
                className="w-full bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-line bg-surface-0 px-3">
              <LockKeyhole size={17} className="text-ink-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          {error && (
            <div role="alert" className="rounded-lg border border-critical/30 bg-critical/10 p-3 text-sm text-critical">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-accent px-4 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign in securely'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-ink-3">
          Authorized users only. Contact your administrator for account access.
        </p>
      </div>
    </div>
  )
}
