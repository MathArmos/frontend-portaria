import { useState, useMemo } from 'react'
import type { Occurrence, OccurrenceStatus } from '@/shared/types/domain'

export type { OccurrenceStatus }
export type { Occurrence }

// ─── Mock Data ─────────────────────────────────────────────────────────────

const MOCK_OCCURRENCES: Occurrence[] = [
  {
    id: 'OC-2841',
    type: 'solic-controle',
    resident: 'Fernanda Castelo',
    apartment: '1207 · Bl B',
    condominium: 'Residencial Aurora Park',
    status: 'OPEN',
    origin: 'AGENT',
    createdAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    reason: 'Tag veicular extra',
    description: 'Moradora solicitou tag adicional para a segunda vaga do edifício.',
    attachments: []
  },
  {
    id: 'OC-2840',
    type: 'bloqueio-exclusao',
    resident: 'Rodrigo Menezes',
    apartment: '502 · Bl A',
    condominium: 'Solar das Palmeiras',
    status: 'IN_PROGRESS',
    origin: 'OPERATOR',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    reason: 'Mudança definitiva',
    description: 'Exclusão completa do cadastro por mudança; remover facial, tags e WhatsApp.',
    attachments: ['contrato.pdf']
  },
  {
    id: 'OC-2839',
    type: 'barulho',
    resident: 'Camila Noronha',
    apartment: '304',
    condominium: 'Edifício Horizonte',
    status: 'RESOLVED',
    origin: 'QUALITY',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    reason: 'Som alto após 22h',
    description: 'Terceira ocorrência do mesmo apto em 30 dias. Síndico notificado.',
    attachments: []
  },
  {
    id: 'OC-2837',
    type: 'chamado-tecnico',
    resident: '—',
    apartment: '—',
    condominium: 'Residencial Aurora Park',
    status: 'OPEN',
    origin: 'OPERATOR',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    reason: 'Facial portaria principal',
    description: 'Equipamento de reconhecimento facial com falhas intermitentes desde ontem.',
    attachments: []
  }
]

// ─── Hook ──────────────────────────────────────────────────────────────────

export interface CreatePayload {
  typeId: string
  reason: string
  values: Record<string, unknown>
}

export const useOccurrences = () => {
  const [occurrences, setOccurrences] = useState<Occurrence[]>(MOCK_OCCURRENCES)
  const [filterStatus, setFilterStatus] = useState<OccurrenceStatus | 'ALL'>('ALL')
  const [filterType, setFilterType] = useState<string>('ALL')
  const [selectedOccurrenceId, setSelectedOccurrenceId] = useState<string | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [justCreatedId, setJustCreatedId] = useState<string | null>(null)

  const filteredOccurrences = useMemo(() => {
    return occurrences.filter(occ => {
      const matchStatus = filterStatus === 'ALL' || occ.status === filterStatus
      const matchType   = filterType === 'ALL'   || occ.type   === filterType
      return matchStatus && matchType
    })
  }, [occurrences, filterStatus, filterType])

  const selectedOccurrence = useMemo(
    () => occurrences.find(occ => occ.id === selectedOccurrenceId) ?? null,
    [occurrences, selectedOccurrenceId]
  )

  const openStatusCount = useMemo(
    () => occurrences.filter(occ => occ.status === 'OPEN').length,
    [occurrences]
  )

  const assumeOccurrence = (id: string) => {
    setOccurrences(prev =>
      prev.map(occ => occ.id === id ? { ...occ, status: 'IN_PROGRESS' } : occ)
    )
  }

  const resolveOccurrence = (id: string) => {
    setOccurrences(prev =>
      prev.map(occ => occ.id === id ? { ...occ, status: 'RESOLVED' } : occ)
    )
  }

  const addFromPayload = (payload: CreatePayload): Occurrence => {
    const nextNum = 2842 + (occurrences.length - MOCK_OCCURRENCES.length)
    const v = payload.values
    const pick = (k: string): string | undefined => {
      const val = v[k]
      return typeof val === 'string' ? val : undefined
    }
    const newOcc: Occurrence = {
      id: `OC-${nextNum}`,
      type: payload.typeId,
      resident: pick('morador') ?? pick('solicitante') ?? pick('usuario') ?? '—',
      apartment: pick('apt') ?? '—',
      condominium: pick('condominio') ?? 'Residencial Aurora Park',
      status: 'OPEN',
      origin: 'OPERATOR',
      createdAt: new Date().toISOString(),
      reason: payload.reason,
      description: pick('descricao') ?? pick('problema') ?? `Registrada via wizard — ${payload.reason}.`,
      attachments: []
    }
    setOccurrences(prev => [newOcc, ...prev])
    setJustCreatedId(newOcc.id)
    window.setTimeout(() => setJustCreatedId(null), 1500)
    return newOcc
  }

  return {
    occurrences: filteredOccurrences,
    allOccurrences: occurrences,
    selectedOccurrence,
    openStatusCount,
    justCreatedId,
    filters: {
      status: filterStatus,
      type: filterType,
      setStatus: setFilterStatus,
      setType: setFilterType
    },
    modals: {
      details: {
        isOpen: !!selectedOccurrenceId,
        open: (id: string) => setSelectedOccurrenceId(id),
        close: () => setSelectedOccurrenceId(null)
      },
      create: {
        isOpen: isCreateModalOpen,
        open: () => setIsCreateModalOpen(true),
        close: () => setIsCreateModalOpen(false)
      }
    },
    actions: {
      assume: assumeOccurrence,
      resolve: resolveOccurrence,
      addFromPayload
    }
  }
}
