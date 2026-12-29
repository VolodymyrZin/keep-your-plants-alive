import type {
  PlantDetails,
  PlantsCatalogParams,
  PlantsCatalogResponse,
  PlantSpeciesResponse,
} from '@/types/plant';
import { api } from './api';

export async function getPlantSpecies() {
  const { data } = await api.get<PlantSpeciesResponse[]>('/catalog/species');
  return data;
}
export async function getPlantById(id: string) {
  const { data } = await api.get<PlantDetails>(`/catalog/${id}`);
  return data;
}
export async function getPlants(params: PlantsCatalogParams) {
  const { data } = await api.get<PlantsCatalogResponse>('/catalog', {
    params,
  });
  return data;
}
