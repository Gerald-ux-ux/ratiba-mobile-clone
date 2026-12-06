import { AxiosResponse } from 'axios'
import { POST } from '../apiMethods'
import { LoginRequest, RegisterRequest, ResetPasswordRequest, VerifyOtpRequest } from './types'

export async function login(item: LoginRequest) {
  return await POST<AxiosResponse>('/auth/login', item, true)
}

export async function register(item: RegisterRequest) {
  return await POST<AxiosResponse>('/users/', item)
}

export async function logout() {
  return await POST<AxiosResponse>('/auth/logout', {})
}

export const verifyOtp = async (item: VerifyOtpRequest) => {
  return await POST<AxiosResponse>('/users/verify-otp', item)
}

export const resendOtp = async (email: string) => {
  return await POST<AxiosResponse>(`/users/resend-otp?email=${email}`)
}

export const forgotPassword = async (email: string) => {
  return await POST<AxiosResponse>(`/password-reset/forgot-password`, { email })
}

export const resetPassword = async (item: ResetPasswordRequest) => {
  return await POST<AxiosResponse>('/password-reset/reset-password', item)
}