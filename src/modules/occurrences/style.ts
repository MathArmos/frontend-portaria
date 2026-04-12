import styled from 'styled-components'

// ─── Double-Bezel Card Pattern ─────────────────────────────────────────────
// As defined in design.md: Outer shell with large radius + Inner core

export const ModuleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: fadeIn 0.8s var(--transition-main);

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`

export const DoubleBezelContainer = styled.div`
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 2rem; /* As per design.md */
  padding: 8px; /* The "shell" spacing */
  box-shadow: var(--glass-shadow);
  position: relative;
  overflow: hidden;
`

export const InnerCore = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: calc(2rem - 8px);
  padding: 24px;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

// ─── Typography & Elements ──────────────────────────────────────────────────

export const ModuleTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--color-text);
  margin-bottom: 8px;
`

export const HeaderActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 12px;
`

// ─── Table & Listing ───────────────────────────────────────────────────────

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 12px;
  text-align: left;
`

export const Th = styled.th`
  padding: 0 20px 8px 20px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`

export const Td = styled.td`
  padding: 20px;
  font-size: 0.95rem;
  color: var(--color-text);
  background: rgba(255, 255, 255, 0.02);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;

  &:first-child {
    border-left: 1px solid rgba(255, 255, 255, 0.05);
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
    position: relative;
    overflow: hidden;
  }

  &:last-child {
    border-right: 1px solid rgba(255, 255, 255, 0.05);
    border-top-right-radius: 16px;
    border-bottom-right-radius: 16px;
  }
`

export const Tr = styled.tr`
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);

  &:hover {
    transform: translateY(-2px) scale(1.005);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
    
    td {
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(255, 255, 255, 0.15);
    }

    td:first-child::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      /* Using a subtle blue glow for the list indicator */
      background: #3b82f6;
      box-shadow: 0 0 12px #3b82f6;
    }
  }
`

// ─── Badges & Tags ──────────────────────────────────────────────────────────

export const OriginTag = styled.span<{ $origin: 'AGENT' | 'OPERATOR' | 'QUALITY' }>`
  padding: 4px 12px;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  
  ${({ $origin }) => {
    switch ($origin) {
      case 'AGENT':
        return `
          background: rgba(168, 85, 247, 0.15);
          color: #c084fc;
          border: 1px solid rgba(168, 85, 247, 0.3);
        `
      case 'OPERATOR':
        return `
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.3);
        `
      case 'QUALITY':
        return `
          background: rgba(245, 158, 11, 0.15);
          color: #fbbf24;
          border: 1px solid rgba(245, 158, 11, 0.3);
        `
    }
  }}
`

export const StatusBadge = styled.span<{ $status: string }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 600;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ $status }) => {
      switch ($status) {
        case 'OPEN': return '#ef4444';
        case 'IN_PROGRESS': return '#3b82f6';
        case 'RESOLVED': return '#10b981';
        case 'CRITICAL': return '#000000';
        default: return '#cbd5e1';
      }
    }};
    box-shadow: 0 0 8px ${({ $status }) => ($status === 'CRITICAL' ? 'rgba(0,0,0,0.4)' : 'transparent')};
  }
`

// ─── Filters ────────────────────────────────────────────────────────────────

export const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`

export const StyledSelect = styled.select`
  padding: 8px 16px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: var(--color-text);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 500;
  outline: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.6);
  }

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
  }

  option {
    background: #ffffff;
    color: #1e293b;
  }
`

// ─── Modal / Drawer ────────────────────────────────────────────────────────

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(24px); /* deep blur 3xl-ish */
  -webkit-backdrop-filter: blur(24px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  animation: fadeIn 0.3s ease;
`

export const ModalContent = styled.div`
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(16px);
  border-radius: 2rem;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 32px 64px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  animation: slideUp 0.4s var(--transition-main);

  @keyframes slideUp {
    from { transform: translateY(40px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
`

export const ModalHeader = styled.div`
  padding: 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`

export const ModalBody = styled.div`
  padding: 24px;
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

export const ModalFooter = styled.div`
  padding: 24px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  background: rgba(255, 255, 255, 0.3);
`
