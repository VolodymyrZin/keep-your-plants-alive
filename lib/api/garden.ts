import type { GardenFilter, Plant, WateringResponse } from '@/types/plant';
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
