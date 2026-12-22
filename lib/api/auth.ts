import type {
  CheckSessionResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '@/types/auth';
import { api } from './api';
import { User } from '@/types/user';

export async function login(values: LoginRequest) {
  const { data } = await api.post<LoginResponse>('/auth/login', values);
  return data;
}
export async function register(values: RegisterRequest) {
  const { data } = await api.post<RegisterResponse>('/auth/register', values);
  return data;
}
export async function refreshSession() {
  const { data } = await api.get<CheckSessionResponse>('/auth/session');
  return data;
}
export async function getCurrentUser() {
  const { data } = await api.get<User>('/users/current');
  return data;
}
