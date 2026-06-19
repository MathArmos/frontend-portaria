// shared/utils/occurrences.ts
// Pure formatting utilities for the occurrences domain.

import { OCCURRENCE_TYPES } from '@/modules/occurrences/config/occurrenceTypes';

export const formatType = (type: string): string => {
  const meta = OCCURRENCE_TYPES.find((t) => t.id === type);
  if (meta) return meta.label;

  switch (type) {
    case 'TAG_REQUEST':
      return 'Solicitação de tag';
    case 'IMAGE_REQUEST':
      return 'Solicitação de imagem';
    case 'BLOQUEIO_EXCLUSAO':
      return 'Bloqueio / Exclusão';
    case 'BARULHO':
      return 'Barulho';
    case 'SEGURANÇA':
      return 'Segurança';
    case 'MANUTENÇÃO':
      return 'Manutenção';
    default:
      return type.replace(/_/g, ' ');
  }
};

export const formatStatus = (status: string): string => {
  switch (status) {
    case 'OPEN':
      return 'Aberta';
    case 'IN_PROGRESS':
      return 'Em progresso';
    case 'RESOLVED':
      return 'Resolvido';
    case 'CRITICAL':
      return 'Crítico';
    default:
      return status;
  }
};
