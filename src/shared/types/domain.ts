// shared/types/domain.ts
// Business/domain types specific to the Portaria system.
// Never mix with visual types from uikit/types.ts.

export type StatusOcorrencia = 'aberta' | 'em_andamento' | 'fechada';

export type NivelAcesso = 'admin' | 'operador' | 'qualidade' | 'gestao';

export type TipoVisitante = 'visitante' | 'prestador' | 'morador';

export type StatusAcesso = 'permitido' | 'negado' | 'pendente';

export type TipoOcorrencia = 'seguranca' | 'manutencao' | 'entrega' | 'visita' | 'outro';

// ─── Shared Entities ───────────────────────────────────────────────────────

export interface Condominium {
  id: string;
  tenantId: string;
  name: string;
  address: string | null;
  active: boolean;
}

export interface Apartment {
  id: string;
  tenantId: string;
  condominiumId: string;
  identifier: string;
  block: string | null;
  floor: number | null;
  type: 'APARTMENT' | 'HOUSE' | 'COMMERCIAL';
  active: boolean;
}

export interface Resident {
  id: string;
  tenantId: string;
  condominiumId: string;
  apartmentId: string;
  name: string;
  phone: string;
  active: boolean;
}

// ─── Occurrences Module ────────────────────────────────────────────────────

export type OccurrenceStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CRITICAL';
export type OccurrenceOrigin = 'AGENT' | 'OPERATOR' | 'QUALITY';

export interface Occurrence {
  id: string;
  type: string;
  resident: string;
  apartment?: string;
  condominium: string;
  status: OccurrenceStatus;
  origin: OccurrenceOrigin;
  createdAt: string;
  reason: string;
  description?: string;
  attachments: string[];
}

export type DeviceType = 'TAG' | 'TAG_VEHICLE' | 'GATE_CONTROL';

export type DeviceStatus =
  | 'REQUESTED'
  | 'SEPARATING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'ACTIVE'
  | 'BLOCKED'
  | 'LOST'
  | 'RETURNED';

export interface Device {
  id: string;
  serial: string;
  type: DeviceType;
  residentName?: string;
  apartment: string;
  condominium: string;
  status: DeviceStatus;
  requestedAt: string;
  estimatedDeliveryAt: string;
  slaDays: number;
}

// Payload for creating a device via backend API
export interface CreateDevicePayload {
  condominiumId: string;
  apartmentId: string;
  residentId: string;
  serial: string;
  type: DeviceType;
  deliverySLADays: number;
  beneficiaryName?: string;
  vehicleModel?: string;
  vehicleBrand?: string;
  vehiclePlate?: string;
  vehicleColor?: string;
}
