import React from 'react'
import { Table, Th, Td, Tr, OriginTag, StatusBadge } from '../style'
import { Occurrence } from '../hooks/useOccurrences'

interface OccurrenceListProps {
  occurrences: Occurrence[]
  onSelect: (id: string) => void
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
              <div style={{ fontWeight: 600 }}>{occ.type}</div>
            </Td>
            <Td>
              <div style={{ fontWeight: 500 }}>{occ.resident}</div>
              <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>{occ.condominium}</div>
            </Td>
            <Td>
              <StatusBadge $status={occ.status}>{occ.status}</StatusBadge>
            </Td>
            <Td>
              <OriginTag $origin={occ.origin}>{occ.origin}</OriginTag>
            </Td>
            <Td>
              <div style={{ fontSize: '0.9rem' }}>
                {new Date(occ.createdAt).toLocaleDateString()}
              </div>
              <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>
                {new Date(occ.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  )
}

export default OccurrenceList
