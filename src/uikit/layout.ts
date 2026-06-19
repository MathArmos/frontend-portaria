import styled from 'styled-components';
import type { Rounded } from './types';

// ─── Core Layout Primitives ────────────────────────────────────────────────

export const FlexRow = styled.div<{ $gap?: number; $align?: string; $justify?: string }>`
  display: flex;
  flex-direction: row;
  gap: ${({ $gap }) => ($gap !== undefined ? `${$gap}px` : '0')};
  align-items: ${({ $align }) => $align ?? 'center'};
  justify-content: ${({ $justify }) => $justify ?? 'flex-start'};
`;

export const FlexCol = styled.div<{ $gap?: number; $align?: string; $justify?: string }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => ($gap !== undefined ? `${$gap}px` : '0')};
  align-items: ${({ $align }) => $align ?? 'stretch'};
  justify-content: ${({ $justify }) => $justify ?? 'flex-start'};
`;

export const Stack = styled.div<{ $gap?: number }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => ($gap !== undefined ? `${$gap}px` : '16px')};
`;

// ─── Page Wrapper ──────────────────────────────────────────────────────────

export const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: var(--color-bg);
  overflow: hidden;
  padding: 8px;
  gap: 8px;
`;

export const MainContent = styled.main`
  flex: 1;
  overflow: auto;
  padding: 32px;
  padding-top: 8px;

  @media (max-width: 640px) {
    padding: 16px;
  }
`;

export const ContentArea = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
`;

// ─── Glass Panel ──────────────────────────────────────────────────────────

const roundedMap: Record<NonNullable<Rounded>, string> = {
  none: '0px',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  full: 'var(--radius-full)',
};

export const GlassPanel = styled.div<{ $rounded?: Rounded; $padding?: number }>`
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--color-border);
  box-shadow: var(--glass-shadow);
  border-radius: ${({ $rounded = 'lg' }) => roundedMap[$rounded]};
  padding: ${({ $padding }) => ($padding !== undefined ? `${$padding}px` : '24px')};
`;

// ─── Divider ───────────────────────────────────────────────────────────────

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid var(--color-border-subtle);
  margin: 0;
`;
