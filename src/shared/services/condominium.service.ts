import { api } from './api';
import type { Condominium } from '../types/domain';

export const condominiumService = {
  getAll: async (): Promise<Condominium[]> => {
    const { data } = await api.get<Condominium[]>('/condominiums');
    return data;
  },

  getById: async (id: string): Promise<Condominium> => {
    const { data } = await api.get<Condominium>(`/condominiums/${id}`);
    return data;
  },
};
