import type {
  AddPlantFormValues,
  GardenFilter,
  Plant,
  PlantSpeciesResponse,
  WateringResponse,
} from '@/types/plant';
import { api } from './api';

export async function getPlants(params: GardenFilter) {
  const { data } = await api.get<Plant[]>('/garden', {
    params: { filter: params },
  });
  return data;
}
export async function waterPlant(id: string) {
  const { data } = await api.post<WateringResponse>(`/garden/${id}/water`);
  return data;
}
export async function addPlant(params: FormData) {
  const { data } = await api.post<AddPlantFormValues>('/garden', params);
  return data;
}
export async function updatePlantFields(id: string) {
  const { data } = await api.patch<PlantSpeciesResponse>(`/garden/${id}`);
  return data;
}
export async function updatePlantPhoto(id: string) {
  const { data } = await api.patch<PlantSpeciesResponse>(`/garden/${id}/photo`);
  return data;
}
