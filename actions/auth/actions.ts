import { POST } from '../apiMethods'

export async function login(email: string, password: string) {
  //Add correct types
  return await POST<any>('/auth/login', { email, password })
}

export async function register(data: any) {
  //Add correct types
  return await POST<any>('/auth/register', { ...data })
}

export async function logout() {
  return await POST<any>('/auth/logout', {})
}
