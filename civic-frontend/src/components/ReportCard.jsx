import StatusBadge, { CATEGORY_LABELS } from './StatusBadge'

export default function ReportCard({ report, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-lg border px-4 py-3 transition-colors font-body ${
        active
          ? 'border-civic-teal bg-civic-teal/5'
          : 'border-civic-line bg-white hover:border-civic-teal/40'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-medium text-sm text-civic-ink">
          {CATEGORY_LABELS[report.category] || report.category}
        </p>
        <StatusBadge status={report.status} />
      </div>
      <p className="text-sm text-civic-ink/60 mt-1 line-clamp-2">{report.description}</p>
      <p className="text-xs text-civic-ink/40 mt-2">
        {new Date(report.created_at).toLocaleDateString(undefined, {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })}
      </p>
    </button>
  )
}
