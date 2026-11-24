const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export type Algorithm = { slug: string; name: string; category: string; description: string; time_complexity: string; space_complexity: string }

export async function getAlgorithms(): Promise<Algorithm[]> {
  const response = await fetch(`${API_BASE}/algorithms`)
  if (!response.ok) throw new Error('Could not load algorithms')
  const data = await response.json()
  return data.data ?? data
}

export async function getApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/health`)
    return response.ok
  } catch {
    return false
  }
}

export async function saveProgress(payload: { user_id: number; algorithm_slug: string; completed: boolean; notes?: string }) {
  const response = await fetch(`${API_BASE}/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) throw new Error('Could not save progress')
  return response.json()
}


export type SavedVisualization = { id: number; user_id: number; type: 'tree' | 'graph'; name: string; data: Record<string, unknown>; created_at: string; updated_at: string }

function normalizeSavedVisualization(item: Omit<SavedVisualization, 'data'> & { data: unknown }): SavedVisualization {
  let data = item.data
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data)
    } catch {
      // Keep malformed data intact so the visualizer can show its format error.
    }
  }
  return { ...item, data: data as Record<string, unknown> }
}

export async function getSavedVisualizations(type?: 'tree' | 'graph'): Promise<SavedVisualization[]> {
  const query = new URLSearchParams({ user_id: '1' })
  if (type) query.set('type', type)
  const response = await fetch(`${API_BASE}/visualizations?${query.toString()}`, { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error('Could not load saved visualizations')
  const result = await response.json()
  return (result.data ?? []).map(normalizeSavedVisualization)
}

export async function saveVisualization(payload: { type: 'tree' | 'graph'; name: string; data: Record<string, unknown> }) {
  const response = await fetch(`${API_BASE}/visualizations`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...payload, user_id: 1 }),
  })
  if (!response.ok) {
    const result = await response.json().catch(() => ({}))
    throw new Error(result.message || 'Could not save visualization')
  }
  return response.json() as Promise<{ message: string; id: number }>
}

export async function deleteVisualization(id: number) {
  const response = await fetch(`${API_BASE}/visualizations/${id}?user_id=1`, { method: 'DELETE', headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error('Could not delete visualization')
  return response.json()
}
