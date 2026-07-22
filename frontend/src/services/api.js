import axios from 'axios'

const API = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// ——— BIKES ———
export const getBikes = (params = {}) =>
  API.get('/bikes', { params }).then(r => r.data)

export const getBikeById = (id) =>
  API.get(`/bikes/${id}`).then(r => r.data)

// ——— SHOWROOMS ———
export const getShowrooms = (params = {}) =>
  API.get('/showrooms', { params }).then(r => r.data)

export const getShowroomById = (id) =>
  API.get(`/showrooms/${id}`).then(r => r.data)

// ——— SEARCH / FILTER ———
export const searchBikes = (filters = {}) => {
  const params = {}
  if (filters.name)   params.name   = filters.name
  if (filters.brand)  params.brand  = filters.brand
  if (filters.minPrice !== '' && filters.minPrice != null) params.minPrice = filters.minPrice
  if (filters.maxPrice !== '' && filters.maxPrice != null) params.maxPrice = filters.maxPrice
  if (filters.showroomId) params.showroomId = filters.showroomId
  return API.get('/bikes', { params }).then(r => r.data)
}

export default API
