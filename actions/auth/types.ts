export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  gender: string;
  password: string;
  confirmed_password: string;
  role: string;
  is_active: boolean;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface VerifyOtpRequest {
  email: string;
  otp_code: string;
}

export interface ResetPasswordRequest {
  password: string;
  confirm_password: string;
  token: string;
}

export interface LoginUserData {
  access_token: string;
  token_type: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  role: string;
}
