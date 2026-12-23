import type {
  CheckSessionResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '@/types/auth';
import { api } from './api';

export async function register(values: RegisterRequest) {
  const { data } = await api.post<RegisterResponse>('/auth/register', values);
  return data;
}
export async function login(values: LoginRequest) {
  const { data } = await api.post<LoginResponse>('/auth/login', values);
  return data;
}
export async function logout() {
  await api.post('/auth/logout');
}
export async function refreshSession() {
  const { data } = await api.get<CheckSessionResponse>('/auth/session');
  return data;
}
