import axios from 'axios'
import logger from './logger'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach token if present
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers = config.headers || {}
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch (e) {
    // ignore
  }
  return config
})

// log responses errors centrally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    try {
      const url = err?.config?.url
      const status = err?.response?.status
      logger.error('API error', { url, status, message: err.message })
    } catch (e) {
      // ignore
    }
    return Promise.reject(err)
  }
)

export async function getUser() {
  return api.get('/auth/me')
}

export async function login(data) {
  return api.post('/auth/login', data)
}

export async function register(data) {
  return api.post('/auth/register', data)
}

export async function getTasks() {
  return api.get('/items')
}

export async function createTask(data) {
  return api.post('/items', data)
}

export async function updateTask(id, data) {
  return api.put(`/items/${id}`, data)
}

export async function deleteTask(id) {
  return api.delete(`/items/${id}`)
}

export default api
