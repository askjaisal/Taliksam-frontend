
import axios from 'axios'

export function getApiUrl() {
  const configuredUrl = import.meta.env.VITE_API_URL?.trim()

  if (configuredUrl) {
    return configuredUrl.replace(/\/+$/, '')
  }

  if (import.meta.env.DEV) {
    return 'http://localhost:5000'
  }

  return 'https://talkisam-erp.onrender.com'
}

export const API_URL = getApiUrl()

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  withCredentials: true,
})
