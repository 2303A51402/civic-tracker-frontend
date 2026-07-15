import { useState } from 'react'
import { api } from '../api/client'
import StatusBadge, { CATEGORY_LABELS } from '../components/StatusBadge'

export default function Track() {
  const [id, setId] = useState('')
  const [report, setReport] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const search = async (e) => {
    e.preventDefault()
    setError(null)
    setReport(null)
    setLoading(true)
    try {
      const data = await api.getReport(id.trim())
      setReport(data)
    } catch {
      setError('No report found with that ID. Double-check and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto px-5 py-10">
      <h1 className="font-display font-700 text-2xl text-civic-ink mb-1">Track a report</h1>
      <p className="font-body text-civic-ink/60 mb-6">
        Paste the tracking ID you received when you submitted a report.
      </p>
      <form onSubmit={search} className="flex gap-2 mb-6">
        <input
          required
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="e.g. 4e1db32e-3e5b-486f-85e4-18a08530f2c5"
          className="flex-1 border border-civic-line rounded-md px-3 py-2 text-sm font-mono"
        />
        <button
          disabled={loading}
          className="bg-civic-teal text-white rounded-md px-4 py-2 text-sm font-body font-medium disabled:opacity-50"
        >
          {loading ? 'Searching…' : 'Track'}
        </button>
      </form>

      {error && <p className="font-body text-sm text-civic-clay">{error}</p>}

      {report && (
        <div className="rounded-xl border border-civic-line bg-white p-5 font-body">
          <div className="flex items-start justify-between mb-2">
            <h2 className="font-display font-700 text-civic-ink">
              {CATEGORY_LABELS[report.category] || report.category}
            </h2>
            <StatusBadge status={report.status} />
          </div>
          <p className="text-sm text-civic-ink/70 mb-4">{report.description}</p>

          <h3 className="text-xs uppercase tracking-wide text-civic-ink/40 mb-2">History</h3>
          <ol className="space-y-2 border-l-2 border-civic-line pl-4">
            {report.history.map((h, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[21px] top-1 h-2 w-2 rounded-full bg-civic-teal" />
                <p className="text-sm text-civic-ink">
                  {h.old_status ? `${h.old_status.replace('_', ' ')} → ` : 'Created as '}
                  <span className="font-medium">{h.new_status.replace('_', ' ')}</span>
                </p>
                <p className="text-xs text-civic-ink/40">
                  {new Date(h.changed_at).toLocaleString()}
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
