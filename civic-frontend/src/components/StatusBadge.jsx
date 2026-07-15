const STATUS_STYLES = {
  reported: 'bg-civic-clay/10 text-civic-clay border-civic-clay/30',
  in_progress: 'bg-civic-amber/15 text-[#8a5a15] border-civic-amber/40',
  resolved: 'bg-civic-teal/10 text-civic-teal border-civic-teal/30',
}

const STATUS_LABELS = {
  reported: 'Reported',
  in_progress: 'In progress',
  resolved: 'Resolved',
}

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium font-body ${STATUS_STYLES[status] || ''}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {STATUS_LABELS[status] || status}
    </span>
  )
}

export const CATEGORY_LABELS = {
  pothole: 'Pothole',
  garbage: 'Garbage',
  streetlight: 'Streetlight',
  water_leakage: 'Water leakage',
  other: 'Other',
}

export const STATUS_COLOR_HEX = {
  reported: '#C1502E',
  in_progress: '#E8A33D',
  resolved: '#0B3B36',
}
