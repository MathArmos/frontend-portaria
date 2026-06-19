import { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { occurrenceService } from '@/shared/services/occurrence.service';
import type { Occurrence, OccurrenceStatus } from '@/shared/types/domain';

export type { OccurrenceStatus };
export type { Occurrence };

export interface CreatePayload {
  typeId: string;
  reason: string;
  values: Record<string, unknown>;
}

export const useOccurrences = () => {
  const queryClient = useQueryClient();

  // UI state — filters, selection, modals
  const [filterStatus, setFilterStatus] = useState<OccurrenceStatus | 'ALL'>('ALL');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [selectedOccurrenceId, setSelectedOccurrenceId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [justCreatedId, setJustCreatedId] = useState<string | null>(null);

  // Locally-created occurrences (mock until wizard collects residentId/condominiumId UUIDs)
  const [localOccurrences, setLocalOccurrences] = useState<Occurrence[]>([]);

  // ─── Remote data ─────────────────────────────────────────────────────────

  const { data: remoteOccurrences = [] } = useQuery({
    queryKey: ['occurrences'],
    queryFn: occurrenceService.getAll,
  });

  const allOccurrences = useMemo(
    () => [...localOccurrences, ...remoteOccurrences],
    [localOccurrences, remoteOccurrences],
  );

  // ─── Mutations ───────────────────────────────────────────────────────────

  const assumeMutation = useMutation({
    mutationFn: (id: string) => occurrenceService.startProgress(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['occurrences'] });
      const prev = queryClient.getQueryData<Occurrence[]>(['occurrences']);
      queryClient.setQueryData<Occurrence[]>(
        ['occurrences'],
        (old) => old?.map((o) => (o.id === id ? { ...o, status: 'IN_PROGRESS' } : o)) ?? [],
      );
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(['occurrences'], ctx.prev);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['occurrences'] }),
  });

  const resolveMutation = useMutation({
    mutationFn: (id: string) => occurrenceService.resolve(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['occurrences'] });
      const prev = queryClient.getQueryData<Occurrence[]>(['occurrences']);
      queryClient.setQueryData<Occurrence[]>(
        ['occurrences'],
        (old) => old?.map((o) => (o.id === id ? { ...o, status: 'RESOLVED' } : o)) ?? [],
      );
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(['occurrences'], ctx.prev);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['occurrences'] }),
  });

  // ─── Derived state ───────────────────────────────────────────────────────

  const filteredOccurrences = useMemo(() => {
    return allOccurrences.filter((occ) => {
      const matchStatus = filterStatus === 'ALL' || occ.status === filterStatus;
      const matchType = filterType === 'ALL' || occ.type === filterType;
      return matchStatus && matchType;
    });
  }, [allOccurrences, filterStatus, filterType]);

  const selectedOccurrence = useMemo(
    () => allOccurrences.find((occ) => occ.id === selectedOccurrenceId) ?? null,
    [allOccurrences, selectedOccurrenceId],
  );

  const openStatusCount = useMemo(
    () => allOccurrences.filter((occ) => occ.status === 'OPEN').length,
    [allOccurrences],
  );

  // ─── Local create (mock) ─────────────────────────────────────────────────

  const addFromPayload = (payload: CreatePayload): Occurrence => {
    const v = payload.values;
    const pick = (k: string): string | undefined => {
      const val = v[k];
      return typeof val === 'string' ? val : undefined;
    };
    const newOcc: Occurrence = {
      id: `LOCAL-${Date.now()}`,
      type: payload.typeId,
      resident: pick('morador') ?? pick('solicitante') ?? pick('usuario') ?? '—',
      apartment: pick('apt') ?? '—',
      condominium: pick('condominio') ?? '—',
      status: 'OPEN',
      origin: 'OPERATOR',
      createdAt: new Date().toISOString(),
      reason: payload.reason,
      description: pick('descricao') ?? pick('problema'),
      attachments: [],
    };
    setLocalOccurrences((prev) => [newOcc, ...prev]);
    setJustCreatedId(newOcc.id);
    window.setTimeout(() => setJustCreatedId(null), 1500);
    return newOcc;
  };

  // ─── Public API ──────────────────────────────────────────────────────────

  return {
    occurrences: filteredOccurrences,
    allOccurrences,
    selectedOccurrence,
    openStatusCount,
    justCreatedId,
    filters: {
      status: filterStatus,
      type: filterType,
      setStatus: setFilterStatus,
      setType: setFilterType,
    },
    modals: {
      details: {
        isOpen: !!selectedOccurrenceId,
        open: (id: string) => setSelectedOccurrenceId(id),
        close: () => setSelectedOccurrenceId(null),
      },
      create: {
        isOpen: isCreateModalOpen,
        open: () => setIsCreateModalOpen(true),
        close: () => setIsCreateModalOpen(false),
      },
    },
    actions: {
      assume: (id: string) => assumeMutation.mutate(id),
      resolve: (id: string) => resolveMutation.mutate(id),
      addFromPayload,
    },
  };
};
