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
  OccurrenceGrid,
  CardGridCell,
  OpenCounter,
} from './style';
import React, { useState } from 'react';
import { TextMuted } from '@/uikit';
import { useOccurrences, OccurrenceStatus } from './hooks/useOccurrences';
import OccurrenceList from './components/OccurrenceList';
import OccurrenceCard from './components/OccurrenceCard';
import OccurrenceDetails from './components/OccurrenceDetails';
import CreateOccurrence from './components/CreateOccurrence';
import OccurrenceToast from './components/OccurrenceToast';
import { OCCURRENCE_TYPES } from './config/occurrenceTypes';
import { Eyebrow } from './components/createAtoms';
import { Button } from '@/uikit';
import { Plus, LayoutGrid, List } from 'lucide-react';
import type { Occurrence } from '@/shared/types/domain';

const OccurrencesModule: React.FC = () => {
  const {
    occurrences,
    modals,
    filters,
    selectedOccurrence,
    openStatusCount,
    justCreatedId,
    actions,
  } = useOccurrences();
  const [viewMode, setViewMode] = useState<'LIST' | 'GRID'>('GRID');
  const [toast, setToast] = useState<Occurrence | null>(null);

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
          onSave={(payload) => {
            const created = actions.addFromPayload(payload);
            setToast(created);
            modals.create.close();
          }}
        />
      )}

      {toast && <OccurrenceToast occurrence={toast} onDismiss={() => setToast(null)} />}

      <HeaderActions>
        <div>
          <Eyebrow style={{ marginBottom: 10 }}>Módulo · Ocorrências</Eyebrow>
          <ModuleTitle>Ocorrências</ModuleTitle>
          <TextMuted>
            Gestão e acompanhamento de incidentes no condomínio ·{' '}
            <OpenCounter>{openStatusCount} abertas</OpenCounter>
          </TextMuted>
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

            <StyledSelect value={filters.type} onChange={(e) => filters.setType(e.target.value)}>
              <option value="ALL">Todos os Tipos</option>
              {OCCURRENCE_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </StyledSelect>
          </FilterBar>

          <ViewToggleGroup>
            <ViewToggleButton $active={viewMode === 'GRID'} onClick={() => setViewMode('GRID')}>
              <LayoutGrid size={18} />
            </ViewToggleButton>
            <ViewToggleButton $active={viewMode === 'LIST'} onClick={() => setViewMode('LIST')}>
              <List size={18} />
            </ViewToggleButton>
          </ViewToggleGroup>
        </HeaderRight>
      </HeaderActions>

      <DoubleBezelContainer
        style={{
          background: viewMode === 'GRID' ? 'transparent' : undefined,
          border: viewMode === 'GRID' ? 'none' : undefined,
          boxShadow: viewMode === 'GRID' ? 'none' : undefined,
          padding: viewMode === 'GRID' ? 0 : undefined,
        }}
      >
        <InnerCore
          style={{
            background: viewMode === 'GRID' ? 'transparent' : undefined,
            border: viewMode === 'GRID' ? 'none' : undefined,
            padding: viewMode === 'GRID' ? 0 : undefined,
            minHeight: viewMode === 'GRID' ? 'auto' : undefined,
          }}
        >
          {viewMode === 'LIST' ? (
            <OccurrenceList occurrences={occurrences} onSelect={(id) => modals.details.open(id)} />
          ) : (
            <OccurrenceGrid>
              {occurrences.map((occ, i) => (
                <CardGridCell key={occ.id} $i={i}>
                  <OccurrenceCard
                    occurrence={occ}
                    justCreated={occ.id === justCreatedId}
                    onSelect={(id) => modals.details.open(id)}
                  />
                </CardGridCell>
              ))}
            </OccurrenceGrid>
          )}
        </InnerCore>
      </DoubleBezelContainer>
    </ModuleWrapper>
  );
};

export default OccurrencesModule;
