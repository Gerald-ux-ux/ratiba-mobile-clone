import axios from 'axios'

const baseUrl = ''

export async function createApiInstance(token?: string) {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  return axios.create({
    baseURL: `${baseUrl}/api`,
    headers,
  })
}

export async function POST<T>(url: string, data: any) {
  try {
  } catch (error) {}
}

export async function GET<T>(url: string) {
  try {
  } catch (error) {}
}
