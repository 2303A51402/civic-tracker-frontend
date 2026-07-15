import { useEffect, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import ReportMap from '../components/ReportMap'
import ReportCard from '../components/ReportCard'
import { CATEGORY_LABELS } from '../components/StatusBadge'

export default function Home() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api
      .listReports(categoryFilter ? { category: categoryFilter } : {})
      .then((data) => !cancelled && setReports(data))
      .catch(() => !cancelled && setError('Could not reach the API. Is the backend running?'))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [categoryFilter])

  const counts = useMemo(() => {
    const c = { reported: 0, in_progress: 0, resolved: 0 }
    reports.forEach((r) => (c[r.status] = (c[r.status] || 0) + 1))
    return c
  }, [reports])

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-700 text-civic-ink">
            What's broken near you — and who's fixing it.
          </h1>
          <p className="font-body text-civic-ink/60 mt-1 max-w-xl">
            Every pin is a real report from a citizen. Pulsing pins are new and unassigned.
          </p>
        </div>
        <Link
          to="/report"
          className="shrink-0 font-body font-medium text-sm bg-civic-clay text-white px-4 py-2.5 rounded-lg hover:bg-civic-clay/90 transition-colors text-center"
        >
          Report an issue →
        </Link>
      </div>

      <div className="flex flex-wrap gap-4 mb-5 font-body text-sm">
        <Stat label="Reported" value={counts.reported} color="text-civic-clay" />
        <Stat label="In progress" value={counts.in_progress} color="text-[#8a5a15]" />
        <Stat label="Resolved" value={counts.resolved} color="text-civic-teal" />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="ml-auto border border-civic-line rounded-md px-3 py-1.5 bg-white text-civic-ink/80 text-sm"
        >
          <option value="">All categories</option>
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-civic-clay/30 bg-civic-clay/5 text-civic-clay text-sm font-body px-4 py-3">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5" style={{ height: '65vh' }}>
        <div className="rounded-xl overflow-hidden border border-civic-line h-full">
          <ReportMap reports={reports} onSelect={setSelected} />
        </div>
        <div className="overflow-y-auto pr-1 space-y-2 h-full">
          {loading && <p className="font-body text-sm text-civic-ink/50">Loading reports…</p>}
          {!loading && reports.length === 0 && !error && (
            <div className="rounded-lg border border-dashed border-civic-line p-6 text-center">
              <p className="font-body text-sm text-civic-ink/60">
                No reports yet. Be the first to flag something.
              </p>
            </div>
          )}
          {reports.map((r) => (
            <ReportCard
              key={r.id}
              report={r}
              active={selected?.id === r.id}
              onClick={() => setSelected(r)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className="flex items-baseline gap-1.5 font-body">
      <span className={`font-display font-700 text-lg ${color}`}>{value}</span>
      <span className="text-civic-ink/50 text-sm">{label}</span>
    </div>
  )
}
