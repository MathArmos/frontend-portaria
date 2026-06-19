import React from 'react';
import {
  Table,
  Th,
  Td,
  Tr,
  OriginTag,
  StatusBadge,
  TypeLabel,
  ResidentName,
  SubText,
  DatePrimary,
} from '../style';
import { formatType, formatStatus } from '@/shared/utils/occurrences';
import type { Occurrence } from '@/shared/types/domain';

interface OccurrenceListProps {
  occurrences: Occurrence[];
  onSelect: (id: string) => void;
}

const OccurrenceList: React.FC<OccurrenceListProps> = ({ occurrences, onSelect }) => {
  return (
    <Table>
      <thead>
        <tr>
          <Th>Tipo</Th>
          <Th>Morador / Condomínio</Th>
          <Th>Status</Th>
          <Th>Origem</Th>
          <Th>Data</Th>
        </tr>
      </thead>
      <tbody>
        {occurrences.map((occ) => (
          <Tr key={occ.id} onClick={() => onSelect(occ.id)} style={{ cursor: 'pointer' }}>
            <Td>
              <TypeLabel>{formatType(occ.type)}</TypeLabel>
            </Td>
            <Td>
              <ResidentName>{occ.resident}</ResidentName>
              <SubText>{occ.condominium}</SubText>
            </Td>
            <Td>
              <StatusBadge $status={occ.status}>{formatStatus(occ.status)}</StatusBadge>
            </Td>
            <Td>
              <OriginTag $origin={occ.origin}>{occ.origin}</OriginTag>
            </Td>
            <Td>
              <DatePrimary>{new Date(occ.createdAt).toLocaleDateString()}</DatePrimary>
              <SubText>
                {new Date(occ.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </SubText>
            </Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  );
};

export default OccurrenceList;
