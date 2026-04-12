import { Device, DeviceStatus } from '../types/domain'

// Mock Data para fins de apresentação high-end (WOW effect)
let mockDevices: Device[] = [
  { id: '1', serial: 'TAG-10023', type: 'TAG_VEHICLE', residentName: 'João Silva', apartment: '101A', condominium: 'Villa Rica', status: 'REQUESTED', requestedAt: '2026-04-10T10:00:00Z', estimatedDeliveryAt: '2026-04-12T10:00:00Z', slaDays: 2 },
  { id: '2', serial: 'GC-508', type: 'GATE_CONTROL', residentName: 'Maria Silva', apartment: '102B', condominium: 'Villa Rica', status: 'SEPARATING', requestedAt: '2026-04-09T08:00:00Z', estimatedDeliveryAt: '2026-04-10T08:00:00Z', slaDays: 1 }, 
  { id: '3', serial: 'TAG-9099', type: 'TAG', residentName: 'Carlos Dutra', apartment: '50A', condominium: 'Villa Rica', status: 'ACTIVE', requestedAt: '2026-03-01T10:00:00Z', estimatedDeliveryAt: '2026-03-03T10:00:00Z', slaDays: 3 },
  { id: '4', serial: 'TAG-4022', type: 'TAG', residentName: 'Ana Souza', apartment: '20C', condominium: 'Jardins', status: 'SHIPPED', requestedAt: '2026-04-11T12:00:00Z', estimatedDeliveryAt: '2026-04-13T12:00:00Z', slaDays: 2 }
]

export const deviceService = {
  getDevices: async (_filters?: any): Promise<Device[]> => {
    return new Promise(resolve => setTimeout(() => resolve([...mockDevices]), 600))
  },
  
  getDeviceById: async (id: string): Promise<Device> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const d = mockDevices.find(d => d.id === id)
        if (d) resolve(d)
        else reject(new Error('Device not found'))
      }, 400)
    })
  },

  createDevice: async (payload: Omit<Device, 'id' | 'requestedAt' | 'estimatedDeliveryAt' | 'status'>): Promise<Device> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newDevice: Device = {
          ...payload,
          id: Math.random().toString(36).substring(7),
          status: 'REQUESTED',
          requestedAt: new Date().toISOString(),
          estimatedDeliveryAt: new Date(Date.now() + payload.slaDays * 86400000).toISOString()
        }
        mockDevices = [newDevice, ...mockDevices]
        resolve(newDevice)
      }, 800)
    })
  },

  advanceStatus: async (id: string, newStatus: DeviceStatus): Promise<Device> => {
    return new Promise(resolve => {
      setTimeout(() => {
        mockDevices = mockDevices.map(d => d.id === id ? { ...d, status: newStatus } : d)
        resolve(mockDevices.find(d => d.id === id)!)
      }, 600)
    })
  }
}
