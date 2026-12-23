export type HealthStatus = 'healthy' | 'needs_attention' | 'critical';

export type GardenFilter = 'all' | 'today' | 'soon';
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
export interface WateringResponse {
  message: string;
  nextWateringAt: string;
}
