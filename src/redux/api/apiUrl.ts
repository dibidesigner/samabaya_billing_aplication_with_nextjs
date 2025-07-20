// utils/apiUrl.ts
const BASE_URL = 'http://localhost:3000/api'

export async function apiRequest(
  path: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  data: any = null,
  token: string | null = null
) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  // Automatically attach token (if provided or from localStorage)
  const authToken = token || (typeof window !== 'undefined' && localStorage.getItem('token'))
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`
  }

  const options: RequestInit = {
    method,
    headers,
  }

  if (data) {
    options.body = JSON.stringify(data)
  }

  const res = await fetch(`${BASE_URL}${path}`, options)

  if (!res.ok) {
    const errorData = await res.json()
    throw new Error(errorData.error || 'Request failed')
  }

  return res.json()
}
