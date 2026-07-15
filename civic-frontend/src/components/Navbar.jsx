import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Map' },
  { to: '/report', label: 'Report an issue' },
  { to: '/track', label: 'Track a report' },
  { to: '/admin', label: 'Admin' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  return (
    <header className="border-b border-civic-line bg-civic-cream/95 backdrop-blur sticky top-0 z-[1000]">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="h-2.5 w-2.5 rounded-full bg-civic-clay group-hover:bg-civic-amber transition-colors" />
          <span className="font-display font-700 text-lg tracking-tight text-civic-ink">
            Nagar<span className="text-civic-clay">Fix</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3 py-1.5 rounded-md text-sm font-body font-medium transition-colors ${
                pathname === l.to
                  ? 'bg-civic-teal text-civic-cream'
                  : 'text-civic-ink/70 hover:text-civic-ink hover:bg-civic-line/60'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
