import AsyncStorage from '@react-native-async-storage/async-storage'
import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
} from 'axios'


//Not yet set
const BASE_API_URL = process.env.EXPO_PUBLIC_API_URL || ''

const DEFAULT_TIMEOUT = 30000

const TOKEN_KEY = 'access_token'
console.log('BASE_API_URL', process.env.EXPO_GOOGLE_MAPS_API_KEY)
//Type res 
interface ApiResponse<T = unknown> {
  data: T
  status: number
  message?: string
}

const api: AxiosInstance = axios.create({
  baseURL: BASE_API_URL,
  timeout: DEFAULT_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
})

api.interceptors.request.use(
  async (config) => {
    // Check if the request needs authentication
    const isAuthRequired = !config.headers?.['skipAuth']

    if (isAuthRequired) {
      const token = await AsyncStorage.getItem(TOKEN_KEY)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }

    if (config.headers?.['skipAuth']) {
      delete config.headers['skipAuth']
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      await AsyncStorage.removeItem(TOKEN_KEY)
      // add navigation to login or other auth handling 
    }
    return Promise.reject(error)
  },
)

export async function GET<T>(
  url: string,
  skipAuth: boolean = false,
  config: AxiosRequestConfig = {},
): Promise<ApiResponse<T>> {
  if (skipAuth) {
    config.headers = { ...config.headers, skipAuth: true }
  }
  const response: AxiosResponse = await api.get(url, config)
  console.log('response', response)
  return {
    data: response.data,
    status: response.status,
  }
}

export async function POST<T>(
  url: string,
  data?: unknown,
  skipAuth: boolean = false,
  config: AxiosRequestConfig = {},
): Promise<ApiResponse<T>> {
  if (skipAuth) {
    config.headers = { ...config.headers, skipAuth: true }
  }
  const response: AxiosResponse = await api.post(url, data, config)
  // console.log('response', response)
  return {
    data: response.data,
    status: response.status,
  }
}

export async function PUT<T>(
  url: string,
  data?: unknown,
  skipAuth: boolean = false,
  config: AxiosRequestConfig = {},
): Promise<ApiResponse<T>> {
  if (skipAuth) {
    config.headers = { ...config.headers, skipAuth: true }
  }
  const response: AxiosResponse = await api.put(url, data, config)
  console.log('response', response)
  return {
    data: response.data,
    status: response.status,
  }
}

export async function PATCH<T>(
  url: string,
  data?: unknown,
  skipAuth: boolean = false,
  config: AxiosRequestConfig = {},
): Promise<ApiResponse<T>> {
  if (skipAuth) {
    config.headers = { ...config.headers, skipAuth: true }
  }
  const response: AxiosResponse = await api.patch(url, data, config)
  console.log('response', response)
  return {
    data: response.data,
    status: response.status,
  }
}

export async function DELETE<T>(
  url: string,
  skipAuth: boolean = false,
  config: AxiosRequestConfig = {},
): Promise<ApiResponse<T>> {
  if (skipAuth) {
    config.headers = { ...config.headers, skipAuth: true }
  }
  const response: AxiosResponse = await api.delete(url, config)
  console.log('response', response)
  return {
    data: response.data,
    status: response.status,
  }
}

export async function setAuthToken(token: string): Promise<void> {
  await AsyncStorage.setItem(TOKEN_KEY, token)
}

export async function removeAuthToken(): Promise<void> {
  await AsyncStorage.removeItem(TOKEN_KEY)
}

export async function getAuthToken(): Promise<string | null> {
  return await AsyncStorage.getItem(TOKEN_KEY)
}
