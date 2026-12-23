export interface User {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
}
export interface UpdateProfileRequest {
  name?: string;
  phone?: string;
  photo?: File;
}
export interface UserFormValues {
  name: string;
  phone: string;
  photo: File | null;
}
export interface UserStats {
  plantCount: number;
  wateringStreak: number;
}
