import type { UpdateProfileRequest, User, UserStats } from '@/types/user';
import { api } from './api';

export async function getCurrentUser() {
  const { data } = await api.get<User>('/users/current');
  return data;
}

export async function updateProfile(values: UpdateProfileRequest) {
  const formData = new FormData();
  if (values.name !== undefined) {
    formData.append('name', values.name);
  }
  if (values.phone !== undefined) {
    formData.append('phone', values.phone);
  }
  if (values.photo !== undefined) {
    formData.append('photo', values.photo);
  }
  const { data } = await api.patch<User>('/users/profile', formData);
  return data;
}
export async function getUserStats() {
  const { data } = await api.get<UserStats>('/users/stats');
  return data;
}
