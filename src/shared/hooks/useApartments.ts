import { useQuery } from '@tanstack/react-query';
import { apartmentService } from '../services/apartment.service';

export const useApartmentsByCondominium = (condominiumId: string | null) => {
  return useQuery({
    queryKey: ['apartments', condominiumId],
    queryFn: () => apartmentService.getByCondominiumId(condominiumId!),
    enabled: !!condominiumId,
  });
};
