// src/lib/axios.ts
import axios from 'axios'

// No longer used
const api = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export default api
