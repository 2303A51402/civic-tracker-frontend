import { useEffect, useState } from 'react'
import { api } from '../api/client'
import { useAuth } from '../api/useAuth'
import AuthGate from '../components/AuthGate'
import StatusBadge, { CATEGORY_LABELS } from '../components/StatusBadge'

const STATUS_OPTIONS = ['reported', 'in_progress', 'resolved']

export default function Admin() {
  const auth = useAuth()
  const [reports, setReports] = useState([])
  const [summary, setSummary] = useState(null)
  const [error, setError] = useState(null)
  const [updating, setUpdating] = useState(null)

  const load = () => {
    api.listReports().then(setReports).catch(() => {})
    api
      .analyticsSummary()
      .then(setSummary)
      .catch((err) => {
        if (err.response?.status === 403) {
          setError('This account is not an admin. Promote it using the script in the backend README.')
        }
      })
  }

  useEffect(() => {
    if (auth.user) load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.user])

  const changeStatus = async (id, status) => {
    setUpdating(id)
    try {
      await api.updateStatus(id, status)
      load()
    } catch {
      setError('Could not update status — make sure this account has admin access.')
    } finally {
      setUpdating(null)
    }
  }

  if (!auth.user) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-14">
        <AuthGate auth={auth} />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-700 text-2xl text-civic-ink">Admin dashboard</h1>
        <button
          onClick={auth.logout}
          className="font-body text-sm text-civic-ink/50 hover:text-civic-clay"
        >
          Log out
        </button>
      </div>

      {error && (
        <p className="font-body text-sm text-civic-clay bg-civic-clay/5 border border-civic-clay/20 rounded-md px-3 py-2 mb-6">
          {error}
        </p>
      )}

      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <SummaryCard label="Total reports" value={summary.total_reports} />
          {Object.entries(summary.by_status || {}).map(([k, v]) => (
            <SummaryCard key={k} label={k.replace('_', ' ')} value={v} />
          ))}
        </div>
      )}

      <div className="rounded-xl border border-civic-line bg-white overflow-hidden">
        <table className="w-full font-body text-sm">
          <thead className="bg-civic-line/30 text-civic-ink/60 text-xs uppercase tracking-wide">
            <tr>
              <th className="text-left px-4 py-3">Category</th>
              <th className="text-left px-4 py-3">Description</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Update</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-t border-civic-line">
                <td className="px-4 py-3">{CATEGORY_LABELS[r.category] || r.category}</td>
                <td className="px-4 py-3 max-w-xs truncate text-civic-ink/70">{r.description}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={r.status} />
                </td>
                <td className="px-4 py-3">
                  <select
                    disabled={updating === r.id}
                    value={r.status}
                    onChange={(e) => changeStatus(r.id, e.target.value)}
                    className="border border-civic-line rounded-md px-2 py-1 text-xs bg-white"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {reports.length === 0 && (
          <p className="font-body text-sm text-civic-ink/50 px-4 py-8 text-center">
            No reports yet.
          </p>
        )}
      </div>
    </div>
  )
}

function SummaryCard({ label, value }) {
  return (
    <div className="rounded-xl border border-civic-line bg-white px-4 py-3">
      <p className="font-display font-700 text-2xl text-civic-teal">{value}</p>
      <p className="font-body text-xs text-civic-ink/50 capitalize">{label}</p>
    </div>
  )
}
