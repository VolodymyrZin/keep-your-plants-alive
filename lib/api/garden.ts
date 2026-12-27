import type {
  AddPlantFormValues,
  EditPlantDetailsResponse,
  GardenFilter,
  Plant,
  PlantDetailsResponse,
  PlantSpeciesResponse,
  UpdatePlantFormValues,
  UpdatePlantPhotoResponse,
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
export async function deletePlant(id: string): Promise<void> {
  await api.delete(`/garden/${id}`);
}
export async function getPlantById(id: string) {
  const { data } = await api.get<PlantDetailsResponse>(`/garden/${id}`);
  return data;
}
export async function updatePlantFields(
  id: string,
  body: UpdatePlantFormValues
) {
  const { data } = await api.patch<EditPlantDetailsResponse>(
    `/garden/${id}`,
    body
  );
  return data;
}
export async function updatePlantPhoto(id: string, body: FormData) {
  const { data } = await api.patch<UpdatePlantPhotoResponse>(
    `/garden/${id}/photo`,
    body
  );
  return data;
}
