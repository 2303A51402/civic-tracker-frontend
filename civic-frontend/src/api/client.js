import axios from 'axios'

// Point this at your local backend during development,
// and swap to your live Render URL before deploying the frontend.
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'

const client = axios.create({ baseURL: API_BASE })

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('nagarfix_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const api = {
  signup: (data) => client.post('/auth/signup', data).then((r) => r.data),
  login: (data) => client.post('/auth/login', data).then((r) => r.data),

  listReports: (params) => client.get('/reports', { params }).then((r) => r.data),
  myReports: () => client.get('/reports/mine').then((r) => r.data),
  getReport: (id) => client.get(`/reports/${id}`).then((r) => r.data),
  createReport: (data) => client.post('/reports', data).then((r) => r.data),
  updateStatus: (id, status) =>
    client.patch(`/reports/${id}/status`, { status }).then((r) => r.data),
  uploadPhoto: (file) => {
    const form = new FormData()
    form.append('file', file)
    return client
      .post('/reports/upload-photo', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data)
  },
  analyticsSummary: () => client.get('/reports/analytics/summary').then((r) => r.data),
}

export default client
