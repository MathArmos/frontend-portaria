import { api } from './api'
import type { Occurrence, OccurrenceStatus } from '../types/domain'

// Maps backend enum values to frontend display slugs
const BACKEND_TO_SLUG: Record<string, string> = {
  SOLICITACAO_CONTROLE:    'solic-controle',
  SOLICITACAO_TAG_PEDESTRE:'solic-tag',
  PROBLEMA_CONTROLE:       'prob-controle',
  PROBLEMA_TAG_VEICULAR:   'prob-tag',
  SOLICITACAO_SINDICO:     'solic-sindico',
  ADMINISTRATIVO_INTERNO:  'admin-interno',
  ADMINISTRATIVO_EXTERNO:  'admin-externo',
  SOLICITACAO_IMAGEM:      'imagens',
  CHAMADO_TECNICO:         'chamado-tecnico',
  RECLAMACAO_BARULHO:      'barulho',
  BLOQUEIO_EXCLUSAO:       'bloqueio-exclusao',
}

interface BackendOccurrence {
  id: string
  type: string
  status: OccurrenceStatus
  createdBy: string
  createdAt: string
  reason: string | null
  residentId: string
  condominiumId: string
  attachments: { url: string }[]
  resident?: {
    name: string
    unit: string
    condominium: { name: string }
  }
}

function mapOccurrence(o: BackendOccurrence): Occurrence {
  return {
    id: o.id,
    type: BACKEND_TO_SLUG[o.type] ?? o.type,
    resident: o.resident?.name ?? o.residentId,
    apartment: o.resident?.unit,
    condominium: o.resident?.condominium.name ?? o.condominiumId,
    status: o.status,
    origin: o.createdBy as Occurrence['origin'],
    createdAt: o.createdAt,
    reason: o.reason ?? '',
    attachments: o.attachments.map(a => a.url),
  }
}

export const occurrenceService = {
  getAll: async (): Promise<Occurrence[]> => {
    const { data } = await api.get<BackendOccurrence[]>('/occurrences')
    return data.map(mapOccurrence)
  },

  startProgress: async (id: string): Promise<Occurrence> => {
    const { data } = await api.patch<BackendOccurrence>(`/occurrences/${id}/progress`)
    return mapOccurrence(data)
  },

  resolve: async (id: string): Promise<Occurrence> => {
    const { data } = await api.patch<BackendOccurrence>(`/occurrences/${id}/resolve`)
    return mapOccurrence(data)
  },
}
