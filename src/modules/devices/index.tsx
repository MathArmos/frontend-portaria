import { useState, useMemo } from 'react';
import { Plus, LayoutGrid, List } from 'lucide-react';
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
  DeviceGrid,
  ListWrapper,
  SecondaryFilterBar,
  FilterSelectWrapper,
  FilterSelectLabel,
  FilterSelect,
  ClearFiltersButton,
} from './style';
import { DeviceCard } from './components/DeviceCard';
import { DeviceListTable } from './components/DeviceListTable';
import { DeviceDetailPanel } from './components/DeviceDetailPanel';
import { DeviceCreationWizard } from './components/DeviceCreationWizard';
import { useDevices } from '../../shared/hooks/useDevices';
import { Device } from '../../shared/types/domain';

export default function DevicesPage() {
  const { data: devices, isLoading } = useDevices();
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'CAMERAS' | 'GATEWAYS'>('ALL');
  const [viewMode, setViewMode] = useState<'GRID' | 'LIST'>('GRID');

  const [filterCondominium, setFilterCondominium] = useState('');
  const [filterApartment, setFilterApartment] = useState('');
  const [filterResident, setFilterResident] = useState('');

  const hasSecondaryFilters = filterCondominium || filterApartment || filterResident;

  // Derive options from device data (cascade)
  const condoOptions = useMemo(
    () => [...new Set(devices?.map((d) => d.condominium) ?? [])].sort(),
    [devices],
  );

  const aptOptions = useMemo(() => {
    const base = filterCondominium
      ? devices?.filter((d) => d.condominium === filterCondominium)
      : devices;
    return [...new Set(base?.map((d) => d.apartment) ?? [])].sort();
  }, [devices, filterCondominium]);

  const residentOptions = useMemo(() => {
    const base = devices?.filter((d) => {
      const matchCondo = !filterCondominium || d.condominium === filterCondominium;
      const matchApt = !filterApartment || d.apartment === filterApartment;
      return matchCondo && matchApt;
    });
    return [
      ...new Set((base?.map((d) => d.residentName).filter(Boolean) as string[]) ?? []),
    ].sort();
  }, [devices, filterCondominium, filterApartment]);

  const filteredDevices = useMemo(
    () =>
      devices?.filter((d) => {
        const matchType =
          activeFilter === 'ALL' ||
          (activeFilter === 'GATEWAYS' && d.type === 'GATE_CONTROL') ||
          (activeFilter === 'CAMERAS' && (d.type === 'TAG' || d.type === 'TAG_VEHICLE'));
        const matchCondo = !filterCondominium || d.condominium === filterCondominium;
        const matchApt = !filterApartment || d.apartment === filterApartment;
        const matchResident = !filterResident || d.residentName === filterResident;
        return matchType && matchCondo && matchApt && matchResident;
      }),
    [devices, activeFilter, filterCondominium, filterApartment, filterResident],
  );

  const gatewayCount = devices?.filter((d) => d.type === 'GATE_CONTROL').length || 0;
  const tagCount = devices?.filter((d) => d.type === 'TAG' || d.type === 'TAG_VEHICLE').length || 0;

  function handleCondoChange(val: string) {
    setFilterCondominium(val);
    setFilterApartment('');
    setFilterResident('');
  }

  function handleAptChange(val: string) {
    setFilterApartment(val);
    setFilterResident('');
  }

  function clearSecondaryFilters() {
    setFilterCondominium('');
    setFilterApartment('');
    setFilterResident('');
  }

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
          <PillFilter $active={activeFilter === 'ALL'} onClick={() => setActiveFilter('ALL')}>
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
          <ViewToggleButton $active={viewMode === 'GRID'} onClick={() => setViewMode('GRID')}>
            <LayoutGrid size={18} />
          </ViewToggleButton>
          <ViewToggleButton $active={viewMode === 'LIST'} onClick={() => setViewMode('LIST')}>
            <List size={18} />
          </ViewToggleButton>
        </ViewToggleGroup>
      </FilterBar>

      <SecondaryFilterBar>
        <FilterSelectWrapper>
          <FilterSelectLabel>Condomínio</FilterSelectLabel>
          <FilterSelect
            $hasValue={!!filterCondominium}
            value={filterCondominium}
            onChange={(e) => handleCondoChange(e.target.value)}
          >
            <option value="">Todos os condomínios</option>
            {condoOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </FilterSelect>
        </FilterSelectWrapper>

        <FilterSelectWrapper>
          <FilterSelectLabel>Apartamento</FilterSelectLabel>
          <FilterSelect
            $hasValue={!!filterApartment}
            value={filterApartment}
            onChange={(e) => handleAptChange(e.target.value)}
            disabled={aptOptions.length === 0}
          >
            <option value="">Todos os apartamentos</option>
            {aptOptions.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </FilterSelect>
        </FilterSelectWrapper>

        <FilterSelectWrapper>
          <FilterSelectLabel>Morador</FilterSelectLabel>
          <FilterSelect
            $hasValue={!!filterResident}
            value={filterResident}
            onChange={(e) => setFilterResident(e.target.value)}
            disabled={residentOptions.length === 0}
          >
            <option value="">Todos os moradores</option>
            {residentOptions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </FilterSelect>
        </FilterSelectWrapper>

        {hasSecondaryFilters && (
          <ClearFiltersButton onClick={clearSecondaryFilters}>Limpar filtros</ClearFiltersButton>
        )}
      </SecondaryFilterBar>

      {isLoading ? (
        <div style={{ padding: '4rem', textAlign: 'center', opacity: 0.5, fontSize: '0.9rem' }}>
          Sincronizando dispositivos...
        </div>
      ) : viewMode === 'GRID' ? (
        <DeviceGrid>
          {filteredDevices?.map((device) => (
            <DeviceCard key={device.id} device={device} onSelect={setSelectedDevice} />
          ))}
        </DeviceGrid>
      ) : (
        <ListWrapper>
          <DeviceListTable devices={filteredDevices || []} onSelectDevice={setSelectedDevice} />
        </ListWrapper>
      )}

      <DeviceDetailPanel device={selectedDevice} onClose={() => setSelectedDevice(null)} />
      <DeviceCreationWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
    </PageWrapper>
  );
}
