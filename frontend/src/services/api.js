/**
 * DocuMind API client
 * ---------------------------------------------------------------------
 * Single place the frontend talks to the Spring Boot backend. Every
 * protected endpoint (everything except /api/auth/**) requires a Bearer
 * token — get one via login()/register(), it's stored in localStorage
 * and attached automatically by request().
 * ---------------------------------------------------------------------
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const TOKEN_KEY = 'documind_token'
const USER_KEY = 'documind_user'

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY)
  return raw ? JSON.parse(raw) : null
}

function storeSession(authResponse) {
  localStorage.setItem(TOKEN_KEY, authResponse.token)
  localStorage.setItem(
    USER_KEY,
    JSON.stringify({ id: authResponse.userId, name: authResponse.name, email: authResponse.email })
  )
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

async function request(path, options = {}) {
  const token = getAuthToken()
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  })
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    let message = body
    try {
      message = JSON.parse(body).error || body
    } catch {
      // body wasn't JSON, use as-is
    }
    throw new Error(message || `API error ${res.status}`)
  }
  if (res.status === 204) return null
  return res.json()
}

/* ------------------------------------------------------------------ *
 * Auth
 * ------------------------------------------------------------------ */
export async function register(email, password, name) {
  const auth = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  })
  storeSession(auth)
  return auth
}

export async function login(email, password) {
  const auth = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  storeSession(auth)
  return auth
}

/* ------------------------------------------------------------------ *
 * Chats
 * Backend returns a flat list ordered newest-first — grouped client
 * side into Today / Yesterday / Last Week / Older for the sidebar.
 * ------------------------------------------------------------------ */
export async function fetchChats() {
  return request('/chats')
}

export function groupChatsByDate(chats) {
  const groups = { Today: [], Yesterday: [], 'Last Week': [], Older: [] }
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfYesterday = new Date(startOfToday.getTime() - 86400000)
  const startOfLastWeek = new Date(startOfToday.getTime() - 7 * 86400000)

  for (const chat of chats) {
    const createdAt = new Date(chat.createdAt)
    const item = { id: chat.id, title: chat.title }
    if (createdAt >= startOfToday) groups.Today.push(item)
    else if (createdAt >= startOfYesterday) groups.Yesterday.push(item)
    else if (createdAt >= startOfLastWeek) groups['Last Week'].push(item)
    else groups.Older.push(item)
  }

  // drop empty groups so the sidebar doesn't render blank headers
  return Object.fromEntries(Object.entries(groups).filter(([, items]) => items.length > 0))
}

export async function createChat(title = 'New Chat') {
  return request('/chats', { method: 'POST', body: JSON.stringify({ title }) })
}

/* ------------------------------------------------------------------ *
 * Messages
 * ------------------------------------------------------------------ */
export async function fetchMessages(chatId) {
  return request(`/chats/${chatId}/messages`)
}

export async function sendMessage(chatId, content, documentIds = []) {
  return request(`/chats/${chatId}/messages`, {
    method: 'POST',
    body: JSON.stringify({ content, documentIds }),
  })
}

/* ------------------------------------------------------------------ *
 * Documents
 * supports .pdf, .txt, .md today (server-side extraction via PDFBox)
 * ------------------------------------------------------------------ */
export async function fetchDocuments() {
  return request('/documents')
}

export async function uploadDocument(file, collectionName) {
  const formData = new FormData()
  formData.append('file', file)
  if (collectionName) formData.append('collectionName', collectionName)

  const token = getAuthToken()
  const res = await fetch(`${API_BASE_URL}/documents/upload`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  })
  if (!res.ok) {
    throw new Error((await res.text().catch(() => '')) || `Upload failed (${res.status})`)
  }
  return res.json()
}

export async function deleteDocument(documentId) {
  return request(`/documents/${documentId}`, { method: 'DELETE' })
}
