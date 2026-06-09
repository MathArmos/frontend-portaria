import { Settings, Laptop, Tag, Smartphone } from 'lucide-react'
import { Device, DeviceType } from '../../../shared/types/domain'
import { DEVICE_TYPE_LABELS, pseudoSerial } from '../deviceLabels'
import { 
  GlassCard, 
  CardHeader, 
  CardIconWrapper, 
  CardTitleGroup, 
  CardTitle, 
  StatusPill, 
  SettingsButton, 
  CardContent, 
  DataRow 
} from '../style'

interface DeviceCardProps {
  device: Device
  onSelect: (device: Device) => void
}

export function DeviceCard({ device, onSelect }: DeviceCardProps) {
  const getIcon = (type: DeviceType) => {
    switch (type) {
      case 'GATE_CONTROL':
        return <Laptop size={20} strokeWidth={1.5} />
      case 'TAG':
        return <Tag size={20} strokeWidth={1.5} />
      case 'TAG_VEHICLE':
        return <Smartphone size={20} strokeWidth={1.5} />
      default:
        return <Laptop size={20} strokeWidth={1.5} />
    }
  }

  const isConnected = device.status === 'ACTIVE'

  return (
    <GlassCard onClick={() => onSelect(device)}>
      <CardHeader>
        <CardTitleGroup>
          <CardIconWrapper>
            {getIcon(device.type)}
          </CardIconWrapper>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CardTitle>{DEVICE_TYPE_LABELS[device.type]}</CardTitle>
              <StatusPill $active={isConnected}>
                {isConnected ? 'Conectado' : 'Desconectado'}
              </StatusPill>
            </div>
          </div>
        </CardTitleGroup>
        
        <SettingsButton onClick={(e) => {
          e.stopPropagation()
          onSelect(device)
        }}>
          <Settings size={18} strokeWidth={1.5} />
        </SettingsButton>
      </CardHeader>

      <CardContent>
        <DataRow>
          <span className="label">Serial</span>
          <span className="value">{pseudoSerial(device.id)}</span>
        </DataRow>
        <DataRow>
          <span className="label">Condomínio</span>
          <span className="value">{device.condominium}</span>
        </DataRow>
        <DataRow>
          <span className="label">Data de criação</span>
          <span className="value">{new Date(device.requestedAt).toLocaleDateString('pt-BR')}</span>
        </DataRow>
        <DataRow>
          <span className="label">Localização</span>
          <span className="value">{device.apartment || 'N/A'}</span>
        </DataRow>
      </CardContent>
    </GlassCard>
  )
}
