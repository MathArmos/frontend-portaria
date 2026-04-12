import { useState, useMemo } from 'react'
import type { Occurrence, OccurrenceStatus } from '@/shared/types/domain'

export type { OccurrenceStatus }
export type { Occurrence }

// ─── Mock Data ─────────────────────────────────────────────────────────────

const MOCK_OCCURRENCES: Occurrence[] = [
  {
    id: '1',
    type: 'SEGURANÇA',
    resident: 'Fernanda Castelo',
    apartment: '101',
    condominium: 'Residencial Aurora',
    status: 'OPEN',
    origin: 'AGENT',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    reason: 'Portão aberto',
    description: 'Moradora relatou portão da garagem aberto indevidamente.',
    attachments: []
  },
  {
    id: '2',
    type: 'BLOQUEIO_EXCLUSAO',
    resident: 'Rodrigo Menezes',
    apartment: '502',
    condominium: 'Solar das Palmeiras',
    status: 'IN_PROGRESS',
    origin: 'OPERATOR',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    reason: 'Mudança',
    description: 'Solicitação de exclusão de tag por motivo de mudança.',
    attachments: ['contrato.pdf']
  },
  {
    id: '3',
    type: 'TAG_REQUEST',
    resident: 'Camila Noronha',
    apartment: '304',
    condominium: 'Residencial Aurora',
    status: 'RESOLVED',
    origin: 'QUALITY',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    reason: 'Nova tag veicular',
    description: 'Solicitação de uma nova tag veicular para segunda vaga.',
    attachments: []
  }
]

// ─── Hook ──────────────────────────────────────────────────────────────────

export const useOccurrences = () => {
  const [occurrences, setOccurrences] = useState<Occurrence[]>(MOCK_OCCURRENCES)
  const [filterStatus, setFilterStatus] = useState<OccurrenceStatus | 'ALL'>('ALL')
  const [filterType, setFilterType] = useState<string>('ALL')
  const [selectedOccurrenceId, setSelectedOccurrenceId] = useState<string | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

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

  return {
    occurrences: filteredOccurrences,
    selectedOccurrence,
    openStatusCount,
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
      resolve: resolveOccurrence
    }
  }
}
