import styled, { keyframes } from 'styled-components';

// ─── Animations ────────────────────────────────────────────────────────────

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(32px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(100%); }
  to   { opacity: 1; transform: translateX(0); }
`;

// ─── Overlay (glass backdrop) ──────────────────────────────────────────────

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: var(--overlay-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: ${fadeIn} 0.25s ease;
`;

export const DrawerOverlay = styled(Overlay)`
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  justify-content: flex-end;
  padding: 0;
`;

// ─── Modal Panel ───────────────────────────────────────────────────────────

export const ModalPanel = styled.div<{ $width?: string }>`
  background: var(--modal-bg);
  border: 1px solid var(--modal-border);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 2rem;
  width: ${({ $width }) => $width ?? '600px'};
  max-width: calc(100vw - 40px);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 32px 64px rgba(0, 0, 0, 0.28);
  overflow: hidden;
  animation: ${slideUp} 0.35s cubic-bezier(0.16, 1, 0.3, 1);
`;

export const ModalHeader = styled.div`
  padding: 24px;
  border-bottom: 1px solid var(--modal-divider);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;
`;

export const ModalBody = styled.div`
  padding: 24px;
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ModalFooter = styled.div`
  padding: 20px 24px;
  border-top: 1px solid var(--modal-divider);
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  flex-shrink: 0;
  background: var(--modal-footer-bg);
`;

// ─── Drawer Panel ────────────────────────────────────────────────────────────

export const DrawerPanel = styled.div<{ $width?: string }>`
  background: var(--modal-bg);
  border-left: 1px solid var(--modal-border);
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  width: ${({ $width }) => $width ?? '540px'};
  height: 100dvh;
  display: flex;
  flex-direction: column;
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.15);
  position: relative;
  overflow: hidden;
  animation: ${slideInRight} 0.6s cubic-bezier(0.16, 1, 0.3, 1);

  &::before {
    content: '';
    position: absolute;
    top: -150px;
    right: -150px;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }
`;

export const DrawerHeader = styled.div`
  padding: 40px 48px 24px 48px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 1;
`;

export const DrawerBody = styled.div`
  padding: 0 48px 48px 48px;
  flex: 1;
  overflow-y: auto;
  z-index: 1;
  display: flex;
  flex-direction: column;
`;

export const DrawerFooter = styled.div`
  padding: 32px 48px;
  border-top: 1px solid var(--modal-divider);
  background: var(--modal-footer-bg);
  display: flex;
  justify-content: flex-end;
  z-index: 1;
`;

export const DrawerBloom = styled.div`
  position: absolute;
  bottom: -100px;
  left: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.05) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
`;

// ─── Modal Content Components ──────────────────────────────────────────────

// ─── Tooltip ───────────────────────────────────────────────────────────────

export const TooltipWrapper = styled.div`
  position: relative;
  display: inline-flex;
`;

export const TooltipBox = styled.div`
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  background: #1e293b;
  color: #ffffff;
  font-size: 12px;
  font-family: 'Outfit', sans-serif;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.15s ease;

  ${TooltipWrapper}:hover & {
    opacity: 1;
  }

  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 5px solid transparent;
    border-top-color: #1e293b;
  }
`;
