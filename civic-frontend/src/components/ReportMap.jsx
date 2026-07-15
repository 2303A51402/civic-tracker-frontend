import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { STATUS_COLOR_HEX, CATEGORY_LABELS } from './StatusBadge'

function pinIcon(status) {
  const color = STATUS_COLOR_HEX[status] || '#0B3B36'
  const pulse = status === 'reported' ? 'pulse-marker' : ''
  return L.divIcon({
    className: '',
    html: `
      <div class="${pulse}" style="color:${color}">
        <svg width="26" height="34" viewBox="0 0 26 34" fill="none" xmlns="http://www.w3.org/2000/svg" style="position:relative;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.35))">
          <path d="M13 0C5.8 0 0 5.8 0 13c0 9.75 13 21 13 21s13-11.25 13-21C26 5.8 20.2 0 13 0z" fill="${color}"/>
          <circle cx="13" cy="13" r="5.5" fill="white"/>
        </svg>
      </div>
    `,
    iconSize: [26, 34],
    iconAnchor: [13, 34],
    popupAnchor: [0, -30],
  })
}

// Default center: Warangal, Telangana — swap to your city's coordinates
const DEFAULT_CENTER = [17.9689, 79.5941]

export default function ReportMap({ reports, onSelect }) {
  return (
    <MapContainer
      center={DEFAULT_CENTER}
      zoom={13}
      scrollWheelZoom
      className="h-full w-full rounded-xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {reports.map((r) => (
        <Marker
          key={r.id}
          position={[r.latitude, r.longitude]}
          icon={pinIcon(r.status)}
          eventHandlers={{ click: () => onSelect && onSelect(r) }}
        >
          <Popup>
            <div className="font-body text-sm space-y-1">
              <p className="font-semibold">{CATEGORY_LABELS[r.category] || r.category}</p>
              <p className="text-civic-ink/70">{r.description}</p>
              <p className="text-xs uppercase tracking-wide text-civic-ink/50 pt-1">
                {r.status.replace('_', ' ')}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
