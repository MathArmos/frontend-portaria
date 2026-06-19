import styled from 'styled-components';
import { X, ArrowRight, ShieldBan, RefreshCcw, RotateCcw } from 'lucide-react';
import { Device } from '../../../shared/types/domain';
import { DEVICE_TYPE_LABELS, pseudoSerial } from '../deviceLabels';
import { useAdvanceDeviceState } from '../../../shared/hooks/useDevices';
import {
  DrawerOverlay,
  DrawerPanel,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerBloom,
  Heading,
  Text,
  TextMuted,
  Badge,
  Button,
  IconButton,
} from '@/uikit';

// ─── Local Styled Components ───────────────────────────────────────────────

const MetaGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 32px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
`;

const MetaItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  .label-group {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
`;

const ActionList = styled.div`
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CloseButtonWrapper = styled.div`
  position: absolute;
  top: 32px;
  right: 32px;
  z-index: 10;
`;

interface Props {
  device: Device | null;
  onClose: () => void;
}

export function DeviceDetailPanel({ device, onClose }: Props) {
  const advanceStatus = useAdvanceDeviceState();

  const handleAdvance = () => {
    if (!device) return;
    let nextStatus = device.status;
    if (device.status === 'REQUESTED') nextStatus = 'SEPARATING';
    else if (device.status === 'SEPARATING') nextStatus = 'SHIPPED';
    else if (device.status === 'SHIPPED') nextStatus = 'DELIVERED';
    else if (device.status === 'DELIVERED') nextStatus = 'ACTIVE';

    if (nextStatus !== device.status) {
      advanceStatus.mutate({ id: device.id, status: nextStatus });
    }
  };

  const handleAction = (status: 'BLOCKED' | 'LOST' | 'RETURNED') => {
    if (device) {
      advanceStatus.mutate({ id: device.id, status });
    }
  };

  const canAdvance =
    device && ['REQUESTED', 'SEPARATING', 'SHIPPED', 'DELIVERED'].includes(device.status);

  if (!device) return null;

  return (
    <DrawerOverlay onClick={onClose}>
      <DrawerPanel onClick={(e) => e.stopPropagation()} $width="520px">
        <DrawerBloom />

        <CloseButtonWrapper>
          <IconButton onClick={onClose}>
            <X size={20} />
          </IconButton>
        </CloseButtonWrapper>

        <DrawerHeader>
          <TextMuted
            $size="sm"
            $weight="bold"
            style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}
          >
            Detalhamento do Dispositivo
          </TextMuted>
          <Heading $size="xl" $weight="bold">
            {DEVICE_TYPE_LABELS[device.type]}
          </Heading>
          <div style={{ marginTop: '8px' }}>
            <Badge $bg="var(--color-primary-dark)">{device.status}</Badge>
          </div>
        </DrawerHeader>

        <DrawerBody>
          <MetaGrid>
            <MetaItem>
              <div className="label-group">
                <TextMuted $size="sm" $weight="semibold">
                  Serial
                </TextMuted>
                <Text $weight="bold">{pseudoSerial(device.id)}</Text>
              </div>
            </MetaItem>

            <MetaItem>
              <div className="label-group">
                <TextMuted $size="sm" $weight="semibold">
                  Morador Responsável
                </TextMuted>
                <Text $weight="bold">{device.residentName || 'Não vinculado'}</Text>
              </div>
            </MetaItem>

            <MetaItem>
              <div className="label-group">
                <TextMuted $size="sm" $weight="semibold">
                  Unidade / Condomínio
                </TextMuted>
                <Text $weight="bold">
                  {device.apartment} — {device.condominium}
                </Text>
              </div>
            </MetaItem>

            <MetaItem>
              <div className="label-group">
                <TextMuted $size="sm" $weight="semibold">
                  Prazo Final (SLA)
                </TextMuted>
                <Text $weight="bold">
                  {new Date(device.estimatedDeliveryAt).toLocaleDateString('pt-BR')}
                  <span style={{ opacity: 0.5, fontWeight: 400, marginLeft: '8px' }}>
                    ({device.slaDays} dias)
                  </span>
                </Text>
              </div>
            </MetaItem>
          </MetaGrid>

          <ActionList>
            {canAdvance && (
              <Button
                $fullWidth
                $size="lg"
                onClick={handleAdvance}
                disabled={advanceStatus.isPending}
              >
                {advanceStatus.isPending ? 'Sincronizando...' : 'Avançar para Próximo Status'}
                <ArrowRight size={18} />
              </Button>
            )}

            {device.status === 'ACTIVE' && (
              <>
                <Button
                  $variant="danger"
                  $fullWidth
                  $size="lg"
                  onClick={() => handleAction('BLOCKED')}
                  disabled={advanceStatus.isPending}
                >
                  Bloquear Dispositivo
                  <ShieldBan size={18} />
                </Button>

                <Button
                  $variant="ghost"
                  $fullWidth
                  $size="lg"
                  onClick={() => handleAction('LOST')}
                  disabled={advanceStatus.isPending}
                >
                  Marcar como Perdido
                  <RefreshCcw size={18} />
                </Button>
              </>
            )}

            {['BLOCKED', 'LOST', 'ACTIVE'].includes(device.status) && (
              <Button
                $variant="secondary"
                $fullWidth
                $size="lg"
                onClick={() => handleAction('RETURNED')}
                disabled={advanceStatus.isPending}
              >
                Registrar Devolução
                <RotateCcw size={18} />
              </Button>
            )}
          </ActionList>
        </DrawerBody>

        <DrawerFooter>
          <TextMuted $size="sm" $align="right" style={{ width: '100%' }}>
            ID: {device.id}
          </TextMuted>
        </DrawerFooter>
      </DrawerPanel>
    </DrawerOverlay>
  );
}
