const API_BASE = 'https://prop-mgmt-api-174753908596.us-central1.run.app'

export async function fetchProperties() {
  const res = await fetch(`${API_BASE}/properties`)
  if (!res.ok) throw new Error('Failed to fetch properties')
  return res.json()
}

export async function fetchProperty(id) {
  const res = await fetch(`${API_BASE}/properties/${id}`)
  if (!res.ok) throw new Error(`Failed to fetch property ${id}`)
  return res.json()
}

export async function createProperty(data) {
  const res = await fetch(`${API_BASE}/properties`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Failed to create property')
  }
  return res.json()
}

export async function updateProperty(id, data) {
  const res = await fetch(`${API_BASE}/properties/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Failed to update property')
  }
  return res.json()
}

export async function deleteProperty(id) {
  const res = await fetch(`${API_BASE}/properties/${id}`, {
    method: 'DELETE'
  })
  if (!res.ok) throw new Error('Failed to delete property')
  return res.json()
}

export async function fetchIncome(propertyId) {
  const res = await fetch(`${API_BASE}/income/${propertyId}`)
  if (!res.ok) throw new Error('Failed to fetch income records')
  return res.json()
}

export async function createIncome(propertyId, data) {
  const res = await fetch(`${API_BASE}/income/${propertyId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Failed to create income record')
  }
  return res.json()
}

export async function fetchExpenses(propertyId) {
  const res = await fetch(`${API_BASE}/expenses/${propertyId}`)
  if (!res.ok) throw new Error('Failed to fetch expense records')
  return res.json()
}

export async function createExpense(propertyId, data) {
  const res = await fetch(`${API_BASE}/expenses/${propertyId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Failed to create expense record')
  }
  return res.json()
}

export async function deleteExpense(expenseId) {
  const res = await fetch(`${API_BASE}/expenses/record/${expenseId}`, {
    method: 'DELETE'
  })
  if (!res.ok) throw new Error('Failed to delete expense record')
  return res.json()
}
