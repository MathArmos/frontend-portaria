import {
  ModuleWrapper,
  DoubleBezelContainer,
  InnerCore,
  ModuleTitle,
  HeaderActions,
  HeaderRight,
  FilterBar,
  StyledSelect,
  ViewToggleGroup,
  ViewToggleButton,
  OccurrenceGrid
} from './style'
import React, { useState } from 'react'
import { TextMuted } from '@/uikit'
import { useOccurrences, OccurrenceStatus } from './hooks/useOccurrences'
import OccurrenceList from './components/OccurrenceList'
import OccurrenceCard from './components/OccurrenceCard'
import OccurrenceDetails from './components/OccurrenceDetails'
import CreateOccurrence from './components/CreateOccurrence'
import { Button } from '@/uikit'
import { Plus, LayoutGrid, List } from 'lucide-react'

const OccurrencesModule: React.FC = () => {
  const { occurrences, modals, filters, selectedOccurrence, actions } = useOccurrences()
  const [viewMode, setViewMode] = useState<'LIST' | 'GRID'>('GRID')

  return (
    <ModuleWrapper>
      {selectedOccurrence && (
        <OccurrenceDetails 
          occurrence={selectedOccurrence}
          onClose={() => modals.details.close()}
          onAssume={(id) => actions.assume(id)}
          onResolve={(id) => actions.resolve(id)}
        />
      )}

      {modals.create.isOpen && (
        <CreateOccurrence 
          onClose={() => modals.create.close()} 
          onSave={(data) => {
            console.log('Nova ocorrência:', data);
            modals.create.close();
          }} 
        />
      )}

      <HeaderActions>
        <div>
          <ModuleTitle>Ocorrências</ModuleTitle>
          <TextMuted>Gestão e acompanhamento de incidentes no condomínio.</TextMuted>
        </div>

        <HeaderRight>
          <Button onClick={() => modals.create.open()}>
            <Plus size={18} /> Nova Ocorrência
          </Button>

          <FilterBar>
            <StyledSelect
              value={filters.status}
              onChange={(e) => filters.setStatus(e.target.value as OccurrenceStatus | 'ALL')}
            >
              <option value="ALL">Todos os Status</option>
              <option value="OPEN">Aberta</option>
              <option value="IN_PROGRESS">Em progresso</option>
              <option value="RESOLVED">Resolvido</option>
            </StyledSelect>

            <StyledSelect
              value={filters.type}
              onChange={(e) => filters.setType(e.target.value)}
            >
              <option value="ALL">Todos os Tipos</option>
              <option value="BARULHO">Barulho</option>
              <option value="SEGURANÇA">Segurança</option>
              <option value="MANUTENÇÃO">Manutenção</option>
              <option value="BLOQUEIO_EXCLUSAO">Bloqueio / Exclusão</option>
              <option value="TAG_REQUEST">Solicitação de tag</option>
              <option value="IMAGE_REQUEST">Solicitação de imagem</option>
            </StyledSelect>
          </FilterBar>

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
        </HeaderRight>
      </HeaderActions>

      <DoubleBezelContainer style={{ background: viewMode === 'GRID' ? 'transparent' : undefined, border: viewMode === 'GRID' ? 'none' : undefined, boxShadow: viewMode === 'GRID' ? 'none' : undefined, padding: viewMode === 'GRID' ? 0 : undefined }}>
        <InnerCore style={{ background: viewMode === 'GRID' ? 'transparent' : undefined, border: viewMode === 'GRID' ? 'none' : undefined, padding: viewMode === 'GRID' ? 0 : undefined, minHeight: viewMode === 'GRID' ? 'auto' : undefined }}>
          {viewMode === 'LIST' ? (
            <OccurrenceList 
              occurrences={occurrences} 
              onSelect={(id) => modals.details.open(id)} 
            />
          ) : (
            <OccurrenceGrid>
              {occurrences.map((occ) => (
                <OccurrenceCard 
                  key={occ.id} 
                  occurrence={occ} 
                  onSelect={(id) => modals.details.open(id)} 
                />
              ))}
            </OccurrenceGrid>
          )}
        </InnerCore>
      </DoubleBezelContainer>
    </ModuleWrapper>
  )
}

export default OccurrencesModule
