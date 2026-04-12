import styled from 'styled-components'
import { X, ArrowRight, ShieldBan, RefreshCcw, RotateCcw } from 'lucide-react'
import { Device } from '../../../shared/types/domain'
import { useAdvanceDeviceState } from '../../../shared/hooks/useDevices'

const playfair = "'Playfair Display', serif"

const Overlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(253, 251, 247, 0.4);
  backdrop-filter: blur(8px);
  z-index: 50;
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  pointer-events: ${({ $isOpen }) => ($isOpen ? 'all' : 'none')};
  transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1);
`

const PanelShell = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 520px;
  background: #ffffff;
  z-index: 60;
  transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(100%)')};
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -20px 0 60px -10px rgba(0, 0, 0, 0.05);
  border-left: 1px solid #1a1a1a;
`

const PanelCore = styled.div`
  background: #ffffff;
  height: 100%;
  padding: 4rem 3rem;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  position: relative;
  
  /* Noise overlay on panel as well */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 50;
    opacity: 0.02;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  }
`

const CloseButton = styled.button`
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.1);
  width: 44px;
  height: 44px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1a1a1a;
  cursor: pointer;
  position: absolute;
  top: 4rem;
  right: 3rem;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 100;

  &:hover {
    border-color: #1a1a1a;
    transform: rotate(90deg);
  }
`

const SerialHeader = styled.h2`
  font-family: ${playfair};
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
  color: #1a1a1a;
`

const MetadataGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-top: 3rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
`

const MetaItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-bottom: 1px dashed rgba(0, 0, 0, 0.1);
  padding-bottom: 0.5rem;

  label {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    font-weight: 800;
    color: #1a1a1a;
    opacity: 0.4;
  }
  span {
    font-size: 1rem;
    font-weight: 600;
    color: #1a1a1a;
  }
`

const ActionSection = styled.div`
  margin-top: 3rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const MagneticActionBtn = styled.button<{ $variant?: 'danger' | 'ghost' }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 14px 14px 32px;
  border-radius: 999px;
  background: ${({ $variant }) => 
    $variant === 'danger' ? '#fff5f5' : 
    $variant === 'ghost' ? 'transparent' : '#1a1a1a'};
  color: ${({ $variant }) => 
    $variant === 'danger' ? '#c53030' : 
    $variant === 'ghost' ? '#1a1a1a' : '#fff'};
  border: ${({ $variant }) => 
    $variant === 'danger' ? '1px solid #feb2b2' : 
    '1px solid #1a1a1a'};
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: scale(0.98);
    opacity: 0.9;
  }

  .icon-box {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 999px;
    background: ${({ $variant }) => 
      $variant === 'danger' ? 'rgba(197, 48, 48, 0.1)' : 
      $variant === 'ghost' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.1)'};
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &:hover .icon-box {
    transform: translateX(4px);
  }
`

interface Props {
  device: Device | null
  onClose: () => void
}

export function DeviceDetailPanel({ device, onClose }: Props) {
  const advanceStatus = useAdvanceDeviceState()

  const handleAdvance = () => {
    if (!device) return
    let nextStatus = device.status
    if (device.status === 'REQUESTED') nextStatus = 'SEPARATING'
    else if (device.status === 'SEPARATING') nextStatus = 'SHIPPED'
    else if (device.status === 'SHIPPED') nextStatus = 'DELIVERED'
    else if (device.status === 'DELIVERED') nextStatus = 'ACTIVE'

    if (nextStatus !== device.status) {
      advanceStatus.mutate({ id: device.id, status: nextStatus as any })
    }
  }

  const handleAction = (status: 'BLOCKED' | 'LOST' | 'RETURNED') => {
    if (device) {
      advanceStatus.mutate({ id: device.id, status })
    }
  }

  if (!device) return <Overlay $isOpen={false} />

  const canAdvance = ['REQUESTED', 'SEPARATING', 'SHIPPED', 'DELIVERED'].includes(device.status)

  return (
    <>
      <Overlay $isOpen={!!device} onClick={onClose} />
      <PanelShell $isOpen={!!device}>
        <PanelCore>
          <CloseButton onClick={onClose}>
            <X strokeWidth={1} size={22} />
          </CloseButton>

          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 800, opacity: 0.4 }}>Detalhamento</div>
          <SerialHeader>{device.serial}</SerialHeader>
          <div style={{ color: '#1a1a1a', opacity: 0.6, fontSize: '0.85rem', fontWeight: 600 }}>Estado Atual: <span style={{ color: '#1a1a1a', fontWeight: 800 }}>{device.status}</span></div>

          <MetadataGrid>
            <MetaItem>
              <label>Tipo</label>
              <span>{device.type.replace('_', ' ')}</span>
            </MetaItem>
            <MetaItem>
              <label>Morador</label>
              <span>{device.residentName || 'N/A'}</span>
            </MetaItem>
            <MetaItem>
              <label>Localização</label>
              <span>{device.apartment} — {device.condominium}</span>
            </MetaItem>
            <MetaItem>
              <label>Prazo Final (SLA)</label>
              <span>{new Date(device.estimatedDeliveryAt).toLocaleDateString('pt-BR')} ({device.slaDays} dias)</span>
            </MetaItem>
          </MetadataGrid>

          <ActionSection>
            {canAdvance && (
              <MagneticActionBtn onClick={handleAdvance} disabled={advanceStatus.isPending}>
                Avançar Status
                <div className="icon-box">
                  <ArrowRight strokeWidth={1} size={18} />
                </div>
              </MagneticActionBtn>
            )}

            {device.status === 'ACTIVE' && (
              <>
                <MagneticActionBtn $variant="danger" onClick={() => handleAction('BLOCKED')}>
                  Bloquear Dispositivo
                  <div className="icon-box">
                    <ShieldBan strokeWidth={1} size={18} />
                  </div>
                </MagneticActionBtn>
                <MagneticActionBtn $variant="ghost" onClick={() => handleAction('LOST')}>
                  Marcar como Perdido
                  <div className="icon-box">
                    <RefreshCcw strokeWidth={1} size={18} />
                  </div>
                </MagneticActionBtn>
              </>
            )}

            {['BLOCKED', 'LOST', 'ACTIVE'].includes(device.status) && (
              <MagneticActionBtn $variant="ghost" onClick={() => handleAction('RETURNED')}>
                Marcar como Devolvido
                <div className="icon-box">
                  <RotateCcw strokeWidth={1} size={18} />
                </div>
              </MagneticActionBtn>
            )}
          </ActionSection>
        </PanelCore>
      </PanelShell>
    </>
  )
}
