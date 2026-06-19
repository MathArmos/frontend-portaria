import { api } from './api';
import { Device, DeviceStatus, CreateDevicePayload } from '../types/domain';

interface BackendDevice {
  id: string;
  serial: string;
  type: Device['type'];
  status: DeviceStatus;
  deliverySLADays: number;
  requestedAt: string;
  estimatedDeliveryAt: string;
  beneficiaryName?: string | null;
  residentId: string | null;
  condominiumId: string;
  apartmentId: string;
  // Enrichment fields from Prisma includes
  apartment?: { identifier: string; block: string | null };
  condominium?: { name: string };
  resident?: { name: string } | null;
}

function mapDevice(d: BackendDevice): Device {
  const aptLabel = d.apartment
    ? d.apartment.block
      ? `${d.apartment.identifier} (Bloco ${d.apartment.block})`
      : d.apartment.identifier
    : d.apartmentId;

  return {
    id: d.id,
    serial: d.serial,
    type: d.type,
    status: d.status,
    slaDays: d.deliverySLADays,
    requestedAt: d.requestedAt,
    estimatedDeliveryAt: d.estimatedDeliveryAt,
    residentName: d.resident?.name ?? d.beneficiaryName ?? undefined,
    apartment: aptLabel,
    condominium: d.condominium?.name ?? d.condominiumId,
  };
}

// Routes target status to the correct backend endpoint
const STATUS_ENDPOINT: Partial<Record<DeviceStatus, string>> = {
  SEPARATING: 'advance',
  SHIPPED: 'advance',
  DELIVERED: 'advance',
  ACTIVE: 'activate',
  BLOCKED: 'block',
  LOST: 'lost',
  RETURNED: 'returned',
};

export const deviceService = {
  getDevices: async (): Promise<Device[]> => {
    const { data } = await api.get<BackendDevice[]>('/devices');
    return data.map(mapDevice);
  },

  getDeviceById: async (id: string): Promise<Device> => {
    const { data } = await api.get<BackendDevice>(`/devices/${id}`);
    return mapDevice(data);
  },

  createDevice: async (payload: CreateDevicePayload): Promise<Device> => {
    const { data } = await api.post<BackendDevice>('/devices', payload);
    return mapDevice(data);
  },

  advanceStatus: async (id: string, targetStatus: DeviceStatus): Promise<Device> => {
    const endpoint = STATUS_ENDPOINT[targetStatus];
    if (!endpoint) throw new Error(`No endpoint mapped for status ${targetStatus}`);
    const { data } = await api.patch<BackendDevice>(`/devices/${id}/${endpoint}`);
    return mapDevice(data);
  },
};
