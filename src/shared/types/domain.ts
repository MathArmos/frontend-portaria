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

// ─── Occurrences Module ────────────────────────────────────────────────────

export type OccurrenceStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CRITICAL'
export type OccurrenceOrigin = 'AGENT' | 'OPERATOR' | 'QUALITY'

export interface Occurrence {
  id: string
  type: string
  resident: string
  apartment?: string
  condominium: string
  status: OccurrenceStatus
  origin: OccurrenceOrigin
  createdAt: string
  reason: string
  description?: string
  attachments: string[]
}

export type DeviceType = 'TAG' | 'TAG_VEHICLE' | 'GATE_CONTROL'

export type DeviceStatus =
  | 'REQUESTED'
  | 'SEPARATING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'ACTIVE'
  | 'BLOCKED'
  | 'LOST'
  | 'RETURNED'

export interface Device {
  id: string
  serial: string
  type: DeviceType
  residentName?: string
  apartment?: string
  condominium: string
  status: DeviceStatus
  requestedAt: string
  estimatedDeliveryAt: string
  slaDays: number
}
