import { DeviceType } from '../../shared/types/domain';

export const DEVICE_TYPE_LABELS: Record<DeviceType, string> = {
  TAG: 'Tag pedestre',
  TAG_VEHICLE: 'Tag veículo',
  GATE_CONTROL: 'Controle Remoto',
};

// Serial provisório: número estável derivado do id (placeholder até o formato real ser definido)
export function pseudoSerial(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return String(hash).padStart(10, '0');
}
