import { useState } from 'react'
import { Plus, LayoutGrid, List } from 'lucide-react'
import { 
  PageWrapper, 
  HeaderSection, 
  TitleGroup, 
  Title, 
  MagicButton,
  FilterBar,
  FilterGroup,
  PillFilter,
  ViewToggleGroup,
  ViewToggleButton,
  DeviceGrid
} from './style'
import { DeviceCard } from './components/DeviceCard'
import { DeviceListTable } from './components/DeviceListTable'
import { DeviceDetailPanel } from './components/DeviceDetailPanel'
import { DeviceCreationWizard } from './components/DeviceCreationWizard'
import { useDevices } from '../../shared/hooks/useDevices'
import { Device } from '../../shared/types/domain'

export default function DevicesPage() {
  const { data: devices, isLoading } = useDevices()
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null)
  const [isWizardOpen, setIsWizardOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'CAMERAS' | 'GATEWAYS'>('ALL')
  const [viewMode, setViewMode] = useState<'GRID' | 'LIST'>('GRID')

  const filteredDevices = devices?.filter(d => {
    if (activeFilter === 'ALL') return true
    if (activeFilter === 'GATEWAYS') return d.type === 'GATE_CONTROL'
    if (activeFilter === 'CAMERAS') return d.type === 'TAG' // Assuming TAG maps to cameras
    return true
  })

  // Count types
  const gatewayCount = devices?.filter(d => d.type === 'GATE_CONTROL').length || 0
  const tagCount = devices?.filter(d => d.type === 'TAG' || d.type === 'TAG_VEHICLE').length || 0

  return (
    <PageWrapper>
      <HeaderSection>
        <TitleGroup>
          <Title>Todos os dispositivos</Title>
        </TitleGroup>
        
        <MagicButton onClick={() => setIsWizardOpen(true)}>
          <Plus strokeWidth={2.5} size={16} />
          Cadastrar Gateway
        </MagicButton>
      </HeaderSection>

      <FilterBar>
        <FilterGroup>
          <PillFilter 
            $active={activeFilter === 'ALL'} 
            onClick={() => setActiveFilter('ALL')}
          >
            Todos ({devices?.length || 0})
          </PillFilter>
          <PillFilter 
            $active={activeFilter === 'CAMERAS'} 
            onClick={() => setActiveFilter('CAMERAS')}
          >
            Tags ({tagCount})
          </PillFilter>
          <PillFilter 
            $active={activeFilter === 'GATEWAYS'} 
            onClick={() => setActiveFilter('GATEWAYS')}
          >
            Gateways ({gatewayCount})
          </PillFilter>
        </FilterGroup>

        <ViewToggleGroup>
          <ViewToggleButton 
            $active={viewMode === 'GRID'} 
            onClick={() => setViewMode('GRID')}
          >
            <LayoutGrid size={18} />
          </ViewToggleButton>
          <ViewToggleButton 
            $active={viewMode === 'LIST'} 
            onClick={() => setViewMode('LIST')}
          >
            <List size={18} />
          </ViewToggleButton>
        </ViewToggleGroup>
      </FilterBar>

      {isLoading ? (
        <div style={{ padding: '4rem', textAlign: 'center', opacity: 0.5, fontSize: '0.9rem' }}>
          Sincronizando dispositivos...
        </div>
      ) : viewMode === 'GRID' ? (
        <DeviceGrid>
          {filteredDevices?.map(device => (
            <DeviceCard 
              key={device.id} 
              device={device} 
              onSelect={setSelectedDevice} 
            />
          ))}
        </DeviceGrid>
      ) : (
        <div style={{ background: 'white', opacity: 0.9, borderRadius: '1.5rem', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)' }}>
          <DeviceListTable devices={filteredDevices || []} onSelectDevice={setSelectedDevice} />
        </div>
      )}

      <DeviceDetailPanel device={selectedDevice} onClose={() => setSelectedDevice(null)} />
      <DeviceCreationWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
    </PageWrapper>
  )
}

