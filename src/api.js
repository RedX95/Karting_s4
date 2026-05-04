const BASE = '/api'

async function request(url, options) {
  const res = await fetch(url, options)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`HTTP ${res.status}: ${text}`)
  }
  return res.json()
}

export function fetchKartTypes() {
  return request(`${BASE}/kart-types`)
}

export function fetchKarts(params = {}) {
  const sp = new URLSearchParams()
  if (params.cat) sp.set('cat', params.cat)
  if (params.q) sp.set('q', params.q)
  const qs = sp.toString()
  return request(`${BASE}/karts${qs ? '?' + qs : ''}`)
}

export function fetchKart(id) {
  return request(`${BASE}/karts/${id}`)
}

export function createBooking(customer, items, startTime, durationMinutes) {
  return request(`${BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ customer, items, startTime, durationMinutes }),
  })
}

// Admin API
export function fetchAdminBookings() {
  return request(`${BASE}/admin/bookings`)
}

export function deleteBooking(id) {
  return request(`${BASE}/admin/bookings/${id}`, { method: 'DELETE' })
}

export function fetchAdminKarts() {
  return request(`${BASE}/karts`)
}

export function createKart(data) {
  return request(`${BASE}/admin/karts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export function updateKart(id, data) {
  return request(`${BASE}/admin/karts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export function deleteKart(id) {
  return request(`${BASE}/admin/karts/${id}`, { method: 'DELETE' })
}

export function fetchAdminKartTypes() {
  return request(`${BASE}/kart-types`)
}

export function createKartType(data) {
  return request(`${BASE}/admin/kart-types`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export function updateKartType(id, data) {
  return request(`${BASE}/admin/kart-types/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export function deleteKartType(id) {
  return request(`${BASE}/admin/kart-types/${id}`, { method: 'DELETE' })
}
