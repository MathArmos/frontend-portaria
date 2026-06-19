import { useQuery } from '@tanstack/react-query';
import { condominiumService } from '../services/condominium.service';

export const useCondominiums = () => {
  return useQuery({
    queryKey: ['condominiums'],
    queryFn: () => condominiumService.getAll(),
  });
};
