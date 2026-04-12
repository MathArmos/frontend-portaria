import { useState, useMemo } from 'react'

export type OccurrenceStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CRITICAL'
export type OccurrenceOrigin = 'AGENT' | 'OPERATOR' | 'QUALITY'

export interface Occurrence {
  id: string
  type: string
  resident: string
  condominium: string
  status: OccurrenceStatus
  origin: OccurrenceOrigin
  createdAt: string
  reason: string
  attachments: string[]
}

// ─── Mock Data Generator ───────────────────────────────────────────────────

const MOCK_OCCURRENCES: Occurrence[] = [
  {
    id: '1',
    type: 'SEGURANCA',
    resident: 'João Silva (Apto 101)',
    condominium: 'Residencial Aurora',
    status: 'OPEN',
    origin: 'AGENT',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2h ago
    reason: 'Morador relatou portão da garagem aberto indevidamente.',
    attachments: []
  },
  {
    id: '2',
    type: 'BLOQUEIO_EXCLUSAO',
    resident: 'Maria Oliveira (Apto 502)',
    condominium: 'Solar das Palmeiras',
    status: 'IN_PROGRESS',
    origin: 'OPERATOR',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    reason: 'Solicitação de exclusão de tag por motivo de mudança.',
    attachments: ['photo1.jpg']
  },
  {
    id: '3',
    type: 'BARULHO',
    resident: 'Ricardo Santos (Apto 304)',
    condominium: 'Residencial Aurora',
    status: 'RESOLVED',
    origin: 'QUALITY',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5h ago
    reason: 'Reclamação de som alto após as 22h no bloco B.',
    attachments: []
  }
]

// ─── Hook Implementation ───────────────────────────────────────────────────

export const useOccurrences = () => {
  // State
  const [occurrences, setOccurrences] = useState<Occurrence[]>(MOCK_OCCURRENCES)
  const [filterStatus, setFilterStatus] = useState<OccurrenceStatus | 'ALL'>('ALL')
  const [filterType, setFilterType] = useState<string>('ALL')
  const [selectedOccurrenceId, setSelectedOccurrenceId] = useState<string | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  // Derived state (Filtered Data)
  const filteredOccurrences = useMemo(() => {
    return occurrences.filter(occ => {
      const matchStatus = filterStatus === 'ALL' || occ.status === filterStatus
      const matchType = filterType === 'ALL' || occ.type === filterType
      return matchStatus && matchType
    })
  }, [occurrences, filterStatus, filterType])

  const selectedOccurrence = useMemo(() => {
    return occurrences.find(occ => occ.id === selectedOccurrenceId) || null
  }, [occurrences, selectedOccurrenceId])

  const openStatusCount = useMemo(() => {
    return occurrences.filter(occ => occ.status === 'OPEN').length
  }, [occurrences])

  // Handlers
  const assumeOccurrence = (id: string) => {
    setOccurrences(prev => prev.map(occ => 
      occ.id === id ? { ...occ, status: 'IN_PROGRESS' } : occ
    ))
  }

  const resolveOccurrence = (id: string) => {
    setOccurrences(prev => prev.map(occ => 
      occ.id === id ? { ...occ, status: 'RESOLVED' } : occ
    ))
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
