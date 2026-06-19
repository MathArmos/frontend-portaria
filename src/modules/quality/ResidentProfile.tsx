import React from 'react';
import { useParams } from 'react-router-dom';
import {
  ModuleWrapper,
  DoubleBezelContainer,
  InnerCore,
  ModuleTitle,
  HeaderActions,
} from '../occurrences/style';
import { Heading, TextMuted } from '@/uikit';
import { useOccurrences } from '../occurrences/hooks/useOccurrences';
import { formatType, formatStatus } from '@/shared/utils/occurrences';

const ResidentProfile: React.FC = () => {
  const { id } = useParams();
  const { occurrences } = useOccurrences();

  // Fake resident data based on id
  const residentName = id === '101' ? 'João Silva' : 'Maria Oliveira';
  const apartment = id || '101';
  const condo = 'Residencial Aurora';

  // Filter occurrences for this resident
  const residentOccurrences = occurrences.filter(
    (o) => o.resident.includes(residentName) || o.apartment === apartment,
  );

  return (
    <ModuleWrapper>
      <HeaderActions>
        <div>
          <Heading $size="md" style={{ color: 'var(--color-primary)', marginBottom: '8px' }}>
            Perfil do Morador
          </Heading>
          <ModuleTitle>{residentName}</ModuleTitle>
          <TextMuted>
            {condo} • Apartamento {apartment}
          </TextMuted>
        </div>
      </HeaderActions>

      <DoubleBezelContainer style={{ marginTop: '24px' }}>
        <InnerCore>
          <Heading $size="sm" style={{ marginBottom: '16px' }}>
            Histórico de Ocorrências ({residentOccurrences.length})
          </Heading>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {residentOccurrences.length === 0 ? (
              <TextMuted>Nenhuma ocorrência registrada para este morador.</TextMuted>
            ) : (
              residentOccurrences.map((occ) => (
                <div
                  key={occ.id}
                  style={{
                    padding: '16px',
                    background: 'rgba(255, 255, 255, 0.6)',
                    border: '1px solid var(--color-border)',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                    borderRadius: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: '4px' }}>
                      {formatType(occ.type)}
                    </div>
                    <TextMuted>{occ.reason}</TextMuted>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color:
                          occ.status === 'OPEN' ? 'var(--color-danger)' : 'var(--color-success)',
                        fontWeight: 600,
                      }}
                    >
                      {formatStatus(occ.status)}
                    </div>
                    <TextMuted style={{ fontSize: '0.75rem' }}>
                      {new Date(occ.createdAt).toLocaleDateString()}
                    </TextMuted>
                  </div>
                </div>
              ))
            )}
          </div>
        </InnerCore>
      </DoubleBezelContainer>
    </ModuleWrapper>
  );
};

export default ResidentProfile;
