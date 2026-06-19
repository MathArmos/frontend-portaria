import { api } from './api';
import type { Resident } from '../types/domain';

export const residentService = {
  getByCondominiumId: async (condominiumId: string): Promise<Resident[]> => {
    const { data } = await api.get<Resident[]>(`/residents/condominium/${condominiumId}`);
    return data;
  },

  getById: async (id: string): Promise<Resident> => {
    const { data } = await api.get<Resident>(`/residents/${id}`);
    return data;
  },
};
