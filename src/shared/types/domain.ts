// shared/types/domain.ts
// Business/domain types specific to the Portaria system.
// Never mix with visual types from uikit/types.ts.

export type StatusOcorrencia = 'aberta' | 'em_andamento' | 'fechada'

export type NivelAcesso = 'admin' | 'operador' | 'qualidade' | 'gestao'

export type TipoVisitante = 'visitante' | 'prestador' | 'morador'

export type StatusAcesso = 'permitido' | 'negado' | 'pendente'

export type TipoOcorrencia =
  | 'seguranca'
  | 'manutencao'
  | 'entrega'
  | 'visita'
  | 'outro'
