import { api } from './api';
import type { Apartment } from '../types/domain';

export const apartmentService = {
  getByCondominiumId: async (condominiumId: string): Promise<Apartment[]> => {
    const { data } = await api.get<Apartment[]>(`/apartments/condominium/${condominiumId}`);
    return data;
  },

  getAll: async (): Promise<Apartment[]> => {
    const { data } = await api.get<Apartment[]>('/apartments');
    return data;
  },

  getById: async (id: string): Promise<Apartment> => {
    const { data } = await api.get<Apartment>(`/apartments/${id}`);
    return data;
  },
};
