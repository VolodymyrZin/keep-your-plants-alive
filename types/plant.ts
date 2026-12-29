export type HealthStatus = 'healthy' | 'needs_attention' | 'critical';
export type GardenFilter = 'all' | 'today' | 'soon';

export type LightType = 'full_sun' | 'bright_indirect' | 'low_light';
export type DifficultyType = 'easy' | 'medium' | 'hard';
export type HumidityType = 'low' | 'medium' | 'high';
export type WateringFrequencyType =
  | 'daily'
  | 'weekly'
  | 'bi_weekly'
  | 'monthly';
export type SortByType = 'difficulty' | 'popularity';
export type ToxicToPets = 'true' | 'false';

export interface Plant {
  _id: string;
  userId: string;
  speciesId: PlantSpecies;
  nickname: string;
  speciesName: string;
  photoUrl: string;
  location: string;
  acquiredAt: string;
  wateringFrequencyDays: number;
  nextWateringAt: string;
  createdAt: string;
  updatedAt: string;
  healthStatus: HealthStatus;
}
export interface PlantSpecies {
  _id: string;
  scientificName: string;
  commonName: string;
  photoUrl: string;
}
export interface PlantSpeciesResponse {
  _id: string;
  scientificName: string;
  commonName: string;
}

export interface AddPlantFormValues {
  speciesId: string;
  nickname: string;
  location: string;
  acquiredAt: string;
  wateringFrequencyDays: string;
  photo: File | null;
}
export interface AddPlantResponse {
  userId: string;
  speciesId: string;
  nickname: string;
  speciesName: string;
  photoUrl: string;
  location: string;
  acquiredAt: string;
  wateringFrequencyDays: number;
  nextWateringAt: string;
  _id: string;
  wateringLogs: WateringLog[];
  createdAt: string;
  updatedAt: string;
}
export interface WateringLog {
  wateredAt: string;
  _id: string;
}
export interface UpdatePlantFormValues {
  nickname?: string;
  speciesId?: string;
  location?: string;
  acquiredAt?: string;
  wateringFrequencyDays?: number;
}
export interface EditPlantFormValues {
  nickname: string;
  speciesId: string;
  location: string;
  wateringFrequencyDays: number;
}

export interface WateringResponse {
  message: string;
  nextWateringAt: string;
}
export interface PlantDetails {
  _id: string;
  scientificName: string;
  commonName: string;
  photoUrl: string;
  description: string;
  light: string;
  wateringFrequency: string;
  wateringFrequencyDays: number;
  toxicToPets: boolean;
  difficulty: string;
  temperatureMin: number;
  temperatureMax: number;
  humidity: string;
  soilType: string;
  popularityCount: number;
  feedbacksId: unknown[];
  image: string;
  updatedAt: string;
}
export interface PlantDetailsResponse {
  _id: string;
  userId: string;
  speciesId: PlantInfo;
  nickname: string;
  speciesName: string;
  photoUrl: string;
  location: string;
  acquiredAt: string;
  wateringFrequencyDays: number;
  nextWateringAt: string;
  wateringLogs: WateringLog[];
  createdAt: string;
  updatedAt: string;
}
export interface EditPlantDetailsResponse {
  _id: string;
  userId: string;
  speciesId: string;
  nickname: string;
  speciesName: string;
  photoUrl: string;
  location: string;
  acquiredAt: string;
  wateringFrequencyDays: number;
  nextWateringAt: string;
  wateringLogs: WateringLog[];
  createdAt: string;
  updatedAt: string;
}
export interface PlantInfo {
  _id: string;
  scientificName: string;
  commonName: string;
  photoUrl: string;
  description: string;
  light: string;
  wateringFrequency: string;
  wateringFrequencyDays: number;
  toxicToPets: boolean;
  difficulty: string;
  temperatureMin: number;
  temperatureMax: number;
  humidity: string;
  soilType: string;
  popularityCount: number;
  feedbacksId: string[];
  image: string;
  updatedAt: string;
}
export interface UpdatePlantPhotoResponse {
  photoUrl: string;
}

export interface PlantsCatalogResponse {
  plants: PlantCatalogResponse[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}
export interface PlantCatalogResponse {
  _id: string;
  scientificName: string;
  commonName: string;
  photoUrl: string;
  description: string;
  light: LightType;
  wateringFrequency: WateringFrequencyType;
  wateringFrequencyDays: number;
  toxicToPets: boolean;
  difficulty: DifficultyType;
  temperatureMin: number;
  temperatureMax: number;
  humidity: HumidityType;
  soilType: string;
  popularityCount: number;
  feedbacksId: string[];
  image: string;
}
export interface PlantsCatalogParams {
  search?: string;
  light?: LightType;
  wateringFrequency?: WateringFrequencyType;
  toxicToPets?: boolean;
  difficulty?: DifficultyType;
  sortBy?: SortByType;
  page: number;
  limit: number;
}
