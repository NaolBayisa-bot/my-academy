import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
})

// Attach the stored JWT to every request when present.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Surface clear, actionable error messages instead of failing silently.
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (!error.response) {
      // Network error — backend unreachable (wrong proxy target / server down)
      return Promise.reject(
        new Error('Cannot reach the backend. Is the server running on localhost:5000?')
      )
    }
    const { status, data } = error.response
    const message = data?.message || data?.error || `Request failed with status ${status}`
    return Promise.reject(new Error(message))
  }
)

export default api