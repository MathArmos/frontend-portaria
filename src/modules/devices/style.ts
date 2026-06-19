import styled, { keyframes } from 'styled-components';

const outfit = "'Outfit', sans-serif";

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(1.5rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const PageWrapper = styled.div`
  background-color: var(--color-bg);
  color: var(--color-text);
  padding: 4rem 2.5rem;
  font-family: ${outfit};
  position: relative;
  overflow-x: hidden;
`;

export const HeaderSection = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  animation: ${fadeUp} 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
`;

export const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const Title = styled.h1`
  font-size: 1.85rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--color-text);
  margin: 0;
`;

export const FilterBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
  animation: ${fadeUp} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
`;

export const FilterGroup = styled.div`
  display: flex;
  gap: 0.75rem;
  background: var(--color-hover-bg);
  padding: 4px;
  border-radius: 999px;
  border: 1px solid var(--color-border-subtle);
`;

export const PillFilter = styled.button<{ $active?: boolean }>`
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${({ $active }) => ($active ? 'var(--color-surface)' : 'transparent')};
  color: ${({ $active }) => ($active ? 'var(--color-text)' : 'var(--color-text-muted)')};
  border: none;
  box-shadow: ${({ $active }) => ($active ? '0 4px 12px rgba(0, 0, 0, 0.05)' : 'none')};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: var(--color-text);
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
`;

export const DeviceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 1.5rem;
  animation: ${fadeUp} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
`;

export const GlassCard = styled.div`
  background: var(--card-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 2rem;
  padding: 1.75rem;
  border: 1px solid var(--card-border);
  box-shadow: var(--glass-shadow);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.1);
    background: var(--color-surface-raised);
  }
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

export const CardIconWrapper = styled.div`
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.85rem;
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
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
`;

export const StatusPill = styled.div<{ $active?: boolean }>`
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  background: ${({ $active }) =>
    $active ? 'rgba(16, 185, 129, 0.12)' : 'var(--color-surface-raised)'};
  color: ${({ $active }) => ($active ? 'var(--color-success)' : 'var(--color-text-muted)')};
`;

export const SettingsButton = styled.button`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: transparent;
  color: var(--color-icon);
  border: 1px solid var(--color-border-subtle);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: var(--color-surface);
    color: var(--color-text);
    border-color: var(--color-border-strong);
  }
`;

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

export const DataRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;

  .label {
    color: var(--color-text-muted);
  }
  .value {
    color: var(--color-text);
    font-weight: 500;
  }
`;

export const MagicButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: var(--color-text);
  color: var(--color-bg);
  padding: 10px 24px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.85rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    opacity: 0.85;
    transform: translateY(-1px);
  }
`;

// ─── Wizard Specific Styles ────────────────────────────────────────────────

export const slideLeft = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to   { opacity: 1; transform: translateX(0); }
`;

export const StepContainer = styled.div<{ $active: boolean }>`
  display: ${({ $active }) => ($active ? 'flex' : 'none')};
  flex-direction: column;
  gap: 24px;
  animation: ${slideLeft} 0.5s var(--transition-main) both;
`;

export const WizardCloseBtn = styled.button`
  position: absolute;
  top: 40px;
  right: 48px;
  background: var(--color-hover-bg);
  border: 1px solid var(--color-border-subtle);
  width: 36px;
  height: 36px;
  border-radius: 999px;
  color: var(--color-text);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s var(--transition-main);
  z-index: 100;

  &:hover {
    background: var(--color-surface);
    transform: rotate(90deg);
    border-color: var(--color-border-strong);
  }
`;

export const FormLabel = styled.label`
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
  display: block;
`;

export const TypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 8px;
`;

export const TypeCard = styled.div<{ $selected: boolean }>`
  padding: 16px;
  border-radius: 16px;
  border: 1px solid
    ${({ $selected }) => ($selected ? 'var(--color-primary)' : 'var(--color-border-subtle)')};
  background: ${({ $selected }) =>
    $selected ? 'rgba(59, 130, 246, 0.05)' : 'var(--color-surface)'};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all 0.3s var(--transition-main);
  text-align: center;

  &:hover {
    border-color: var(--color-primary);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  svg {
    color: ${({ $selected }) => ($selected ? 'var(--color-primary)' : 'var(--color-icon)')};
  }

  span {
    font-size: 0.75rem;
    font-weight: 600;
    color: ${({ $selected }) => ($selected ? 'var(--color-text)' : 'var(--color-text-muted)')};
  }
`;

export const SuccessScreen = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  gap: 20px;
  animation: ${slideLeft} 0.6s var(--transition-main) both;
`;

export const SuccessIconCircle = styled.div`
  width: 80px;
  height: 80px;
  background: rgba(16, 185, 129, 0.1);
  color: var(--color-success);
  border-radius: 50%;
  border: 1px solid rgba(16, 185, 129, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  margin-bottom: 12px;
`;

export const ListWrapper = styled.div`
  background: var(--card-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border-radius: 1.5rem;
  overflow: hidden;
  border: 1px solid var(--card-border);
  box-shadow: var(--glass-shadow);
  animation: ${fadeUp} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
`;

// ─── Secondary Filter Row ──────────────────────────────────────────────────

export const SecondaryFilterBar = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 0.75rem;
  margin-bottom: 2rem;
  animation: ${fadeUp} 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;
  flex-wrap: wrap;
`;

export const FilterSelectWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1;
  min-width: 160px;
  max-width: 260px;
`;

export const FilterSelectLabel = styled.span`
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--color-text-muted);
  padding-left: 2px;
`;

export const FilterSelect = styled.select<{ $hasValue?: boolean }>`
  appearance: none;
  background: var(--color-hover-bg)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")
    no-repeat right 12px center;
  border: 1px solid
    ${({ $hasValue }) => ($hasValue ? 'var(--color-primary)' : 'var(--color-border-subtle)')};
  border-radius: 999px;
  color: ${({ $hasValue }) => ($hasValue ? 'var(--color-text)' : 'var(--color-text-muted)')};
  cursor: pointer;
  font-family: ${outfit};
  font-size: 0.8rem;
  font-weight: 600;
  padding: 8px 36px 8px 16px;
  transition: all 0.25s ease;
  width: 100%;

  &:hover {
    border-color: var(--color-border-strong);
    color: var(--color-text);
  }

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  option {
    background: var(--color-surface);
    color: var(--color-text);
  }
`;

export const ClearFiltersButton = styled.button`
  align-self: flex-end;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  background: transparent;
  color: var(--color-text-muted);
  border: 1px solid var(--color-border-subtle);
  cursor: pointer;
  transition: all 0.25s ease;
  white-space: nowrap;
  margin-bottom: 1px;

  &:hover {
    color: var(--color-text);
    border-color: var(--color-border-strong);
    background: var(--color-hover-bg);
  }
`;
