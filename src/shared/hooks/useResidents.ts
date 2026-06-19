import { useQuery } from '@tanstack/react-query';
import { residentService } from '../services/resident.service';

export const useResidentsByCondominium = (condominiumId: string | null) => {
  return useQuery({
    queryKey: ['residents', condominiumId],
    queryFn: () => residentService.getByCondominiumId(condominiumId!),
    enabled: !!condominiumId,
  });
};
