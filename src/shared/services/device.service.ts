import { api } from './api'
import { Device, DeviceStatus } from '../types/domain'

interface BackendDevice {
  id: string
  serial: string
  type: Device['type']
  status: DeviceStatus
  deliverySLADays: number
  requestedAt: string
  estimatedDeliveryAt: string
  beneficiaryName?: string | null
  residentId: string
  condominiumId: string
  apartmentId: string
}

function mapDevice(d: BackendDevice): Device {
  return {
    id: d.id,
    serial: d.serial,
    type: d.type,
    status: d.status,
    slaDays: d.deliverySLADays,
    requestedAt: d.requestedAt,
    estimatedDeliveryAt: d.estimatedDeliveryAt,
    residentName: d.beneficiaryName ?? undefined,
    apartment: d.apartmentId,
    condominium: d.condominiumId,
  }
}

// Routes target status to the correct backend endpoint
const STATUS_ENDPOINT: Partial<Record<DeviceStatus, string>> = {
  SEPARATING: 'advance',
  SHIPPED:    'advance',
  DELIVERED:  'advance',
  ACTIVE:     'activate',
  BLOCKED:    'block',
  LOST:       'lost',
  RETURNED:   'returned',
}

export const deviceService = {
  getDevices: async (): Promise<Device[]> => {
    const { data } = await api.get<BackendDevice[]>('/devices')
    return data.map(mapDevice)
  },

  getDeviceById: async (id: string): Promise<Device> => {
    const { data } = await api.get<BackendDevice>(`/devices/${id}`)
    return mapDevice(data)
  },

  // TODO: wizard needs to collect residentId, condominiumId, apartmentId (UUIDs).
  // Kept as mock until the creation form is updated.
  createDevice: async (payload: Omit<Device, 'id' | 'requestedAt' | 'estimatedDeliveryAt' | 'status'>): Promise<Device> => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          ...payload,
          id: Math.random().toString(36).substring(7),
          status: 'REQUESTED',
          requestedAt: new Date().toISOString(),
          estimatedDeliveryAt: new Date(Date.now() + payload.slaDays * 86400000).toISOString(),
        })
      }, 800)
    })
  },

  advanceStatus: async (id: string, targetStatus: DeviceStatus): Promise<Device> => {
    const endpoint = STATUS_ENDPOINT[targetStatus]
    if (!endpoint) throw new Error(`No endpoint mapped for status ${targetStatus}`)
    const { data } = await api.patch<BackendDevice>(`/devices/${id}/${endpoint}`)
    return mapDevice(data)
  },
}
