import { useState } from 'react'

export default function AuthGate({ auth }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (mode === 'login') {
        await auth.login(form.email, form.password)
      } else {
        await auth.signup(form.name, form.email, form.password)
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-sm mx-auto rounded-xl border border-civic-line bg-white p-6">
      <h2 className="font-display font-700 text-lg text-civic-ink mb-1">
        {mode === 'login' ? 'Log in to report an issue' : 'Create an account'}
      </h2>
      <p className="font-body text-sm text-civic-ink/50 mb-4">
        Accounts let you track your own reports later.
      </p>
      <form onSubmit={submit} className="space-y-3 font-body">
        {mode === 'signup' && (
          <input
            required
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border border-civic-line rounded-md px-3 py-2 text-sm"
          />
        )}
        <input
          required
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border border-civic-line rounded-md px-3 py-2 text-sm"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border border-civic-line rounded-md px-3 py-2 text-sm"
        />
        {error && <p className="text-civic-clay text-xs">{error}</p>}
        <button
          disabled={busy}
          className="w-full bg-civic-teal text-white rounded-md py-2 text-sm font-medium disabled:opacity-50"
        >
          {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
        </button>
      </form>
      <button
        onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
        className="mt-3 text-xs text-civic-ink/50 hover:text-civic-teal font-body underline underline-offset-2"
      >
        {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
      </button>
    </div>
  )
}
