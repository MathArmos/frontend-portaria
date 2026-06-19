import styled from 'styled-components';

// ─── Double-Bezel Card Pattern ─────────────────────────────────────────────

export const ModuleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: fadeIn 0.8s var(--transition-main);

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const ViewToggleGroup = styled.div`
  display: flex;
  gap: 4px;
  background: var(--color-hover-bg);
  padding: 4px;
  border-radius: 0.75rem;
  border: 1px solid var(--color-border-subtle);
`;

export const ViewToggleButton = styled.button<{ $active?: boolean }>`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  background: ${({ $active }) => ($active ? 'var(--color-surface)' : 'transparent')};
  color: ${({ $active }) => ($active ? 'var(--color-text)' : 'var(--color-text-subtle)')};
  border: none;
  box-shadow: ${({ $active }) => ($active ? '0 2px 6px rgba(0, 0, 0, 0.05)' : 'none')};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--color-text);
  }
`;

export const OccurrenceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
  padding: 4px;
`;

export const GlassCard = styled.div<{ $status: string; $justCreated?: boolean }>`
  background: var(--card-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border-radius: 1.5rem;
  padding: 1.5rem;
  border: 1px solid var(--card-border);
  box-shadow: var(--glass-shadow);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 6px;
    background: ${({ $status }) => {
      switch ($status) {
        case 'OPEN':
          return '#ef4444';
        case 'IN_PROGRESS':
          return '#3b82f6';
        case 'RESOLVED':
          return '#10b981';
        case 'CRITICAL':
          return '#0f172a';
        default:
          return '#cbd5e1';
      }
    }};
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 15px 35px -5px rgba(0, 0, 0, 0.1);
    background: var(--color-surface-raised);
    border-color: var(--color-border-strong);
  }

  ${({ $justCreated }) =>
    $justCreated && `animation: newCard 0.9s cubic-bezier(0.32, 0.72, 0, 1) both;`}

  @keyframes newCard {
    0% {
      opacity: 0;
      transform: scale(0.94);
      box-shadow: 0 0 0 8px rgba(59, 130, 246, 0.25);
    }
    60% {
      opacity: 1;
      transform: scale(1.02);
      box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
    }
    100% {
      opacity: 1;
      transform: scale(1);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
    }
  }
`;

export const CardGridCell = styled.div<{ $i: number }>`
  animation: cardFadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({ $i }) => $i * 60}ms;

  @keyframes cardFadeInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const OpenCounter = styled.b`
  color: var(--color-danger);
  font-weight: 700;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

export const CardIconWrapper = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background: var(--color-surface);
  color: var(--color-text-muted);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.04);
  border: 1px solid var(--color-border-subtle);
`;

export const CardTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const CardTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
`;

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const CardDescription = styled.p`
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const CardFooter = styled.div`
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border-subtle);
`;

export const DataRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;

  .label {
    color: var(--color-text-muted);
    font-weight: 500;
  }
  .value {
    color: var(--color-text);
    font-weight: 600;
  }
`;

export const DoubleBezelContainer = styled.div`
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--color-border);
  border-radius: 2rem;
  padding: 8px;
  box-shadow: var(--glass-shadow);
  position: relative;
  overflow: hidden;
`;

export const InnerCore = styled.div`
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: calc(2rem - 8px);
  padding: 24px;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

// ─── Typography & Header ────────────────────────────────────────────────────

export const ModuleTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--color-text);
  margin-bottom: 8px;
`;

export const HeaderActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 12px;
`;

export const HeaderRight = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;

// ─── Table & Listing ───────────────────────────────────────────────────────

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 12px;
  text-align: left;
`;

export const Th = styled.th`
  padding: 0 20px 8px 20px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const Td = styled.td`
  padding: 20px;
  font-size: 0.95rem;
  color: var(--color-text);
  background: var(--color-surface);
  border-top: 1px solid var(--color-border-subtle);
  border-bottom: 1px solid var(--color-border-subtle);
  transition: all 0.3s ease;

  &:first-child {
    border-left: 1px solid var(--color-border-subtle);
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
    position: relative;
    overflow: hidden;
  }

  &:last-child {
    border-right: 1px solid var(--color-border-subtle);
    border-top-right-radius: 16px;
    border-bottom-right-radius: 16px;
  }
`;

export const Tr = styled.tr`
  transition:
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);

  &:hover {
    transform: translateY(-2px) scale(1.005);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);

    td {
      background: var(--color-surface-raised);
      border-color: var(--color-border-strong);
    }

    td:first-child::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      background: var(--color-primary);
      box-shadow: 0 0 12px rgba(59, 130, 246, 0.4);
    }
  }
`;

// ─── Table Cell Content ────────────────────────────────────────────────────

export const TypeLabel = styled.div`
  font-weight: 600;
  color: var(--color-text);
`;

export const ResidentName = styled.div`
  font-weight: 500;
  color: var(--color-text);
`;

export const SubText = styled.div`
  font-size: 0.8rem;
  color: var(--color-text-muted);
  opacity: 0.7;
  margin-top: 2px;
`;

export const DatePrimary = styled.div`
  font-size: 0.9rem;
  color: var(--color-text);
`;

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
        `;
      case 'OPERATOR':
        return `
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.3);
        `;
      case 'QUALITY':
        return `
          background: rgba(245, 158, 11, 0.15);
          color: #fbbf24;
          border: 1px solid rgba(245, 158, 11, 0.3);
        `;
    }
  }}
`;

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
        case 'OPEN':
          return '#ef4444';
        case 'IN_PROGRESS':
          return '#3b82f6';
        case 'RESOLVED':
          return '#10b981';
        case 'CRITICAL':
          return '#0f172a';
        default:
          return '#cbd5e1';
      }
    }};
  }
`;

// ─── Filters ────────────────────────────────────────────────────────────────

export const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`;

export const StyledSelect = styled.select`
  padding: 8px 16px;
  border-radius: var(--radius-full);
  background: var(--input-bg);
  border: 1px solid var(--color-border-subtle);
  color: var(--color-text);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 500;
  outline: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: var(--input-bg-focus);
  }

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
  }
`;

// ─── Details Modal Content ─────────────────────────────────────────────────

export const SectionLabel = styled.div`
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  margin-bottom: 6px;
`;

export const InfoName = styled.div`
  font-weight: 500;
  font-size: 1.05rem;
  color: var(--color-text);
`;

export const InfoSub = styled.div`
  font-size: 0.9rem;
  opacity: 0.65;
  color: var(--color-text);
  margin-top: 2px;
`;

export const EmptyAttachments = styled.div`
  padding: 28px;
  border: 1px dashed var(--color-border-strong);
  border-radius: 16px;
  text-align: center;
  color: var(--color-text-muted);
  background: var(--color-surface-raised);
  font-size: 0.9rem;
`;

export const AttachmentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  gap: 12px;
`;

export const AttachmentItem = styled.div`
  aspect-ratio: 1;
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.7rem;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--color-primary);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.12);
    transform: translateY(-1px);
  }

  svg {
    opacity: 0.5;
  }
`;

export const ConfirmBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(239, 68, 68, 0.06);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 12px;
  font-size: 0.875rem;
  color: var(--color-danger);
  font-weight: 500;
  flex: 1;
`;

// ─── Create Occurrence Wizard ──────────────────────────────────────────────

export const StepWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const OptionItem = styled.div<{ $selected?: boolean }>`
  padding: 14px 16px;
  background: ${({ $selected }) =>
    $selected ? 'rgba(59, 130, 246, 0.08)' : 'var(--color-surface)'};
  border: 1px solid
    ${({ $selected }) => ($selected ? 'var(--color-primary)' : 'var(--color-border-subtle)')};
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: ${({ $selected }) => ($selected ? '600' : '400')};
  color: ${({ $selected }) => ($selected ? 'var(--color-primary)' : 'var(--color-text)')};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  transition: all 0.2s ease;

  &:hover {
    background: ${({ $selected }) =>
      $selected ? 'rgba(59, 130, 246, 0.12)' : 'var(--color-surface-raised)'};
    border-color: ${({ $selected }) =>
      $selected ? 'var(--color-primary)' : 'var(--color-border-strong)'};
  }
`;

export const TypeGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

export const TypeOptionItem = styled(OptionItem)`
  text-align: center;
  font-size: 0.8rem;
  font-weight: 600;
`;

export const InputRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-start;
`;

export const SuggestionHint = styled.div`
  font-size: 0.8rem;
  color: var(--color-text-muted);
  opacity: 0.65;
`;
