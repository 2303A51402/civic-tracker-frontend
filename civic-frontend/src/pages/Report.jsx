import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import { useAuth } from '../api/useAuth'
import AuthGate from '../components/AuthGate'
import { CATEGORY_LABELS } from '../components/StatusBadge'

export default function Report() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    category: 'pothole',
    description: '',
    latitude: '',
    longitude: '',
  })
  const [photoFile, setPhotoFile] = useState(null)
  const [locating, setLocating] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const useMyLocation = () => {
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((f) => ({
          ...f,
          latitude: pos.coords.latitude.toFixed(6),
          longitude: pos.coords.longitude.toFixed(6),
        }))
        setLocating(false)
      },
      () => {
        setError('Could not get your location. Enter it manually or allow location access.')
        setLocating(false)
      },
    )
  }

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      let photo_url = null
      if (photoFile) {
        const uploaded = await api.uploadPhoto(photoFile)
        photo_url = uploaded.photo_url
      }
      const created = await api.createReport({
        category: form.category,
        description: form.description,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
        photo_url,
      })
      setSuccess(created)
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not submit the report. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!auth.user) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-14">
        <AuthGate auth={auth} />
      </div>
    )
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-5 py-16 text-center">
        <div className="h-12 w-12 rounded-full bg-civic-teal/10 text-civic-teal flex items-center justify-center mx-auto mb-4 font-display font-700 text-xl">
          ✓
        </div>
        <h1 className="font-display font-700 text-xl text-civic-ink mb-2">Report submitted.</h1>
        <p className="font-body text-civic-ink/60 mb-1">Your tracking ID is:</p>
        <p className="font-mono text-sm bg-civic-line/40 rounded-md px-3 py-2 inline-block mb-6 break-all">
          {success.id}
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => navigate('/')}
            className="font-body text-sm bg-civic-teal text-white px-4 py-2 rounded-lg"
          >
            View on map
          </button>
          <button
            onClick={() => navigate('/track')}
            className="font-body text-sm border border-civic-line px-4 py-2 rounded-lg"
          >
            Track this report
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto px-5 py-10">
      <h1 className="font-display font-700 text-2xl text-civic-ink mb-1">Report an issue</h1>
      <p className="font-body text-civic-ink/60 mb-6">
        Takes under a minute. Every field maps to what the ward office needs to act on it.
      </p>
      <form onSubmit={submit} className="space-y-4 font-body">
        <div>
          <label className="block text-sm font-medium text-civic-ink/80 mb-1">Category</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full border border-civic-line rounded-md px-3 py-2 text-sm bg-white"
          >
            {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-civic-ink/80 mb-1">Description</label>
          <textarea
            required
            rows={3}
            placeholder="What's the issue? Be specific — 'pothole outside bus stop' helps more than 'road damage'."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border border-civic-line rounded-md px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-civic-ink/80 mb-1">Location</label>
          <div className="flex gap-2 mb-2">
            <input
              required
              placeholder="Latitude"
              value={form.latitude}
              onChange={(e) => setForm({ ...form, latitude: e.target.value })}
              className="w-full border border-civic-line rounded-md px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Longitude"
              value={form.longitude}
              onChange={(e) => setForm({ ...form, longitude: e.target.value })}
              className="w-full border border-civic-line rounded-md px-3 py-2 text-sm"
            />
          </div>
          <button
            type="button"
            onClick={useMyLocation}
            className="text-xs font-medium text-civic-teal underline underline-offset-2"
          >
            {locating ? 'Locating…' : 'Use my current location'}
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-civic-ink/80 mb-1">
            Photo (optional)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
            className="w-full text-sm"
          />
        </div>

        {error && (
          <p className="text-civic-clay text-sm bg-civic-clay/5 border border-civic-clay/20 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <button
          disabled={submitting}
          className="w-full bg-civic-clay text-white rounded-lg py-2.5 text-sm font-medium disabled:opacity-50"
        >
          {submitting ? 'Submitting…' : 'Submit report'}
        </button>
      </form>
    </div>
  )
}
