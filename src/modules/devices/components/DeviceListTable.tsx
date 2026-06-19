import styled from 'styled-components';
import { Device, DeviceStatus } from '../../../shared/types/domain';
import { DEVICE_TYPE_LABELS, pseudoSerial } from '../deviceLabels';

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
`;

const Th = styled.th`
  padding: 1.25rem 1.5rem;
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--color-text);
  opacity: 0.4;
  font-weight: 800;
  border-bottom: 2px solid var(--color-border-subtle);
`;

const Td = styled.td`
  padding: 1.25rem 1.5rem;
  font-size: 0.85rem;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border-subtle);
`;

const Tr = styled.tr`
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;

  &:hover {
    background-color: var(--color-hover-bg);
    transform: scale(1.001);
  }
`;

const StatusPill = styled.span<{ $status: DeviceStatus; $overdue?: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 4px; /* more rectangular for editorial feel */
  font-size: 0.6rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;

  background: ${({ $overdue, $status }) =>
    $overdue
      ? 'rgba(239, 68, 68, 0.1)'
      : $status === 'ACTIVE'
        ? 'rgba(16, 185, 129, 0.1)'
        : 'var(--color-surface-hover)'};

  color: ${({ $overdue, $status }) =>
    $overdue
      ? 'var(--color-danger)'
      : $status === 'ACTIVE'
        ? 'var(--color-success)'
        : 'var(--color-text-muted)'};

  border: 1px solid
    ${({ $overdue, $status }) =>
      $overdue
        ? 'rgba(239, 68, 68, 0.2)'
        : $status === 'ACTIVE'
          ? 'rgba(16, 185, 129, 0.2)'
          : 'var(--color-border-subtle)'};
`;

interface DeviceListTableProps {
  devices: Device[];
  onSelectDevice: (device: Device) => void;
}

export function DeviceListTable({ devices, onSelectDevice }: DeviceListTableProps) {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Table>
        <thead>
          <tr>
            <Th>Serial</Th>
            <Th>Tipo</Th>
            <Th>Morador</Th>
            <Th>Localização</Th>
            <Th>Status</Th>
            <Th>Prazo (SLA)</Th>
          </tr>
        </thead>
        <tbody>
          {devices.map((device) => {
            const isOverdue =
              ['REQUESTED', 'SEPARATING', 'SHIPPED'].includes(device.status) && device.slaDays <= 1;

            return (
              <Tr key={device.id} onClick={() => onSelectDevice(device)}>
                <Td style={{ fontWeight: 700, fontSize: '0.9rem' }}>{pseudoSerial(device.id)}</Td>
                <Td>{DEVICE_TYPE_LABELS[device.type]}</Td>
                <Td style={{ fontWeight: 600 }}>{device.residentName}</Td>
                <Td style={{ opacity: 0.6 }}>
                  {device.apartment} — {device.condominium}
                </Td>
                <Td>
                  <StatusPill $status={device.status} $overdue={isOverdue}>
                    {device.status}
                  </StatusPill>
                </Td>
                <Td>
                  <span
                    style={{
                      color: isOverdue ? 'var(--color-danger)' : 'inherit',
                      fontWeight: isOverdue ? 800 : 400,
                    }}
                  >
                    {device.slaDays} {device.slaDays === 1 ? 'dia restante' : 'dias restantes'}
                  </span>
                </Td>
              </Tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}
