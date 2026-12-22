import type { User } from '@/types/user';

export interface LoginRequest {
  email: string;
  password: string;
}
export interface RegisterRequest {
  email: string;
  password: string;
}
export interface RegisterFormValues {
  email: string;
  password: string;
  confirmPassword:string;
}
export interface LoginResponse {
  user: User;
}
export interface RegisterResponse {
  id: string;
  email: string;
}
export interface CheckSessionResponse {
  message: string;
}
