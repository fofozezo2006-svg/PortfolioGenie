import { MOCK_PORTFOLIOS } from './mockPortfolios.js'

const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')
// Set VITE_USE_MOCKS=false once the backend is live, so outages show an error instead of demo data.
const MOCKS_ALLOWED = import.meta.env.VITE_USE_MOCKS !== 'false'

let usingMocks = false
let mockStore = [...MOCK_PORTFOLIOS]

class BackendUnavailableError extends Error {
  constructor() {
    super('Could not reach the server. Check your connection and try again.')
    this.name = 'BackendUnavailableError'
  }
}

export function normalizePortfolio(doc = {}) {
  return {
    id: String(doc._id?.$oid ?? doc._id ?? doc.id ?? ''),
    name: doc.name ?? doc.title ?? 'Untitled portfolio',
    templateName: doc.templateName ?? doc.template?.name ?? doc.template ?? 'Unknown',
    status: String(doc.status).toLowerCase() === 'published' ? 'Published' : 'Draft',
    thumbnailUrl: doc.thumbnailUrl ?? '',
    updatedAt: doc.updatedAt ?? null,
  }
}

async function request(path, { method = 'GET', body } = {}) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      // Add your Authorization header (or `credentials: 'include'`) here.
      headers: {
        Accept: 'application/json',
        ...(body && { 'Content-Type': 'application/json' }),
      },
      body: body && JSON.stringify(body),
    })
  } catch {
    throw new BackendUnavailableError()
  }

  if (response.status === 204) return null

  const type = response.headers.get('content-type') ?? ''
  const isJson = type.includes('application/json')

  // A non-JSON reply with one of these codes means no API is answering at this URL
  // (for example, the Vite dev server replying on its own).
  const noApi = !isJson && [404, 502, 503, 504].includes(response.status)
  const htmlPage = response.ok && type.includes('text/html')
  if (noApi || htmlPage) throw new BackendUnavailableError()

  const data = isJson ? await response.json() : null
  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`)
  }
  return data
}

const mockDelay = () => new Promise((resolve) => setTimeout(resolve, 400))

const unwrap = (data) => data?.data ?? data?.portfolio ?? data

export async function getUserPortfolios() {
  try {
    const data = await request('/portfolios')
    const list = Array.isArray(data) ? data : (data?.data ?? data?.portfolios)
    if (!Array.isArray(list)) throw new Error('Unexpected response from the server.')
    usingMocks = false
    return list.map(normalizePortfolio)
  } catch (error) {
    if (!MOCKS_ALLOWED || !(error instanceof BackendUnavailableError)) throw error
    usingMocks = true
    await mockDelay()
    return mockStore.map(normalizePortfolio)
  }
}

// Writes only touch mock data when the list on screen is mock data. A failed write
// against a real backend is always reported, never faked.
export async function deletePortfolio(portfolioId) {
  if (usingMocks) {
    await mockDelay()
    mockStore = mockStore.filter((doc) => doc._id !== portfolioId)
    return
  }
  await request(`/portfolios/${encodeURIComponent(portfolioId)}`, { method: 'DELETE' })
}

// --- Stubs: call the API only. Add mock behaviour if the UI needs it before the backend exists. ---

export async function createPortfolio(payload) {
  const data = await request('/portfolios', { method: 'POST', body: payload })
  return normalizePortfolio(unwrap(data))
}

export async function renamePortfolio(portfolioId, name) {
  const data = await request(`/portfolios/${encodeURIComponent(portfolioId)}`, {
    method: 'PATCH',
    body: { name },
  })
  return normalizePortfolio(unwrap(data))
}

export async function duplicatePortfolio(portfolioId) {
  const data = await request(`/portfolios/${encodeURIComponent(portfolioId)}/duplicate`, {
    method: 'POST',
  })
  return normalizePortfolio(unwrap(data))
}
