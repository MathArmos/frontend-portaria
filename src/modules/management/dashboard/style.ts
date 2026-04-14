import styled, { keyframes, css } from 'styled-components'

// ─── Domain Types (local to this module) ──────────────────────────────────

export type MetricStatus = 'ok' | 'warning' | 'critical'
export type Period = 'today' | '7d' | '30d'

// ─── Status color map ──────────────────────────────────────────────────────

const STATUS_COLORS: Record<MetricStatus, string> = {
  ok: 'var(--color-success)',
  warning: 'var(--color-warning)',
  critical: 'var(--color-danger)',
}

// ─── Animations ────────────────────────────────────────────────────────────

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.55; transform: scale(1.4); }
`

// ─── Page wrapper ──────────────────────────────────────────────────────────

export const DashboardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`

// ─── Page Header ───────────────────────────────────────────────────────────

export const PageHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
`

export const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`

export const PageTitle = styled.h1`
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 20px;
  font-weight: 600;
  color: var(--color-text);
  letter-spacing: -0.015em;
`

export const PageSubtitle = styled.p`
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  color: var(--color-text-muted);
`

export const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

// ─── Period Selector ───────────────────────────────────────────────────────

export const PeriodGroup = styled.div`
  display: flex;
  align-items: center;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-sm);
  padding: 3px;
  gap: 2px;
`

export const PeriodPill = styled.button<{ $active?: boolean }>`
  padding: 5px 14px;
  border: none;
  border-radius: 6px;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
  background: ${({ $active }) => ($active ? 'var(--color-primary)' : 'transparent')};
  color: ${({ $active }) => ($active ? '#fff' : 'var(--color-text-muted)')};

  &:hover {
    background: ${({ $active }) =>
      $active ? 'var(--color-primary-dark)' : 'var(--color-hover-bg)'};
    color: ${({ $active }) => ($active ? '#fff' : 'var(--color-text)')};
  }
`

// ─── Condo Selector ────────────────────────────────────────────────────────

export const CondoSelect = styled.select`
  height: 34px;
  padding: 0 32px 0 12px;
  border: 1px solid var(--card-border);
  border-radius: var(--radius-sm);
  background-color: var(--card-bg);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  appearance: none;
  color: var(--color-text);
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: var(--color-primary);
  }
`

// ─── Section Label ─────────────────────────────────────────────────────────

export const SectionLabel = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.09em;
  color: var(--color-text-subtle);
  text-transform: uppercase;
  margin-bottom: -12px;
`

// ─── Layer 1 — KPI Grid ────────────────────────────────────────────────────

export const KpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
`

export const KpiCardWrapper = styled.div<{ $status: MetricStatus }>`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-md);
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  position: relative;
  overflow: hidden;
  transition: border-color 0.2s ease;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: ${({ $status }) => STATUS_COLORS[$status]};
    opacity: ${({ $status }) => ($status === 'ok' ? 0 : 1)};
    border-radius: var(--radius-md) var(--radius-md) 0 0;
    transition: opacity 0.3s ease;
  }
`

export const KpiCardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const KpiCardLabel = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-muted);
`

export const StatusDot = styled.div<{ $status: MetricStatus }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $status }) => STATUS_COLORS[$status]};
  flex-shrink: 0;

  ${({ $status }) =>
    $status === 'critical' &&
    css`
      animation: ${pulse} 1.6s ease-in-out infinite;
    `}
`

export const KpiValue = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 38px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.025em;
  line-height: 1;
`

export const KpiCardMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const KpiTarget = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  color: var(--color-text-subtle);
`

export const KpiTrend = styled.div<{ $positive?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 600;
  color: ${({ $positive }) =>
    $positive ? 'var(--color-success)' : 'var(--color-danger)'};
`

// ─── Layer 2 — Middle Row ──────────────────────────────────────────────────

export const MiddleRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 14px;
`

export const ChartBlock = styled.div`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-md);
  padding: 20px 24px;
`

export const BlockHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`

export const BlockTitle = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
`

export const ChartLegend = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  color: var(--color-text-muted);
`

export const LegendLine = styled.div<{ $color: string; $dashed?: boolean }>`
  width: 18px;
  height: 2px;
  background: ${({ $color }) => $color};
  border-radius: 1px;
  ${({ $dashed }) =>
    $dashed &&
    css`
      background: repeating-linear-gradient(
        to right,
        currentColor 0,
        currentColor 4px,
        transparent 4px,
        transparent 8px
      );
    `}
`

// ─── Ranking Block ─────────────────────────────────────────────────────────

export const RankingBlock = styled.div`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-md);
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
`

export const RankingColHeaders = styled.div`
  display: grid;
  grid-template-columns: 22px 1fr 58px 44px 44px;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-border-subtle);
  font-family: 'Outfit', sans-serif;
  font-size: 10.5px;
  font-weight: 500;
  color: var(--color-text-subtle);
  letter-spacing: 0.04em;
  text-transform: uppercase;
`

export const RankingRow = styled.div<{ $alert?: boolean }>`
  display: grid;
  grid-template-columns: 22px 1fr 58px 44px 44px;
  gap: 8px;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border-subtle);
  align-items: center;
  background: ${({ $alert }) =>
    $alert ? 'rgba(239, 68, 68, 0.04)' : 'transparent'};

  &:last-child {
    border-bottom: none;
  }
`

export const RankingRank = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 600;
  color: var(--color-text-subtle);
  text-align: center;
`

export const RankingName = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const RankingCell = styled.div<{ $alert?: boolean }>`
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  font-weight: 600;
  text-align: right;
  color: ${({ $alert }) =>
    $alert ? 'var(--color-danger)' : 'var(--color-text)'};
`

// ─── Layer 3 — Bottom Row ──────────────────────────────────────────────────

export const BottomRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 260px 260px;
  gap: 14px;
`

export const DetailBlock = styled.div`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-md);
  padding: 20px 24px;
`

// ─── Occurrences Table ─────────────────────────────────────────────────────

export const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`

export const Th = styled.th`
  text-align: left;
  padding: 0 0 8px;
  font-family: 'Outfit', sans-serif;
  font-size: 10.5px;
  font-weight: 500;
  color: var(--color-text-subtle);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--color-border-subtle);
`

export const Tr = styled.tr`
  border-bottom: 1px solid var(--color-border-subtle);

  &:last-child {
    border-bottom: none;
  }
`

export const Td = styled.td`
  padding: 10px 0;
  font-family: 'Outfit', sans-serif;
  font-size: 12.5px;
  color: var(--color-text);
  vertical-align: middle;
`

export const OccStatusBadge = styled.span<{ $status: string }>`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  font-family: 'Outfit', sans-serif;
  background: ${({ $status }) =>
    $status === 'OPEN'
      ? 'rgba(239, 68, 68, 0.12)'
      : 'rgba(59, 130, 246, 0.12)'};
  color: ${({ $status }) =>
    $status === 'OPEN' ? 'var(--color-danger)' : 'var(--color-primary)'};
`

export const TimeOpen = styled.span<{ $urgent?: boolean }>`
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 500;
  color: ${({ $urgent }) =>
    $urgent ? 'var(--color-warning)' : 'var(--color-text-muted)'};
`

// ─── Access Stats ──────────────────────────────────────────────────────────

export const StatRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 0;
  border-bottom: 1px solid var(--color-border-subtle);

  &:last-child {
    border-bottom: none;
  }
`

export const StatLabel = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 12.5px;
  color: var(--color-text-muted);
`

export const StatValue = styled.div<{ $variant?: 'default' | 'danger' | 'warning' }>`
  font-family: 'Outfit', sans-serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: ${({ $variant }) =>
    $variant === 'danger'
      ? 'var(--color-danger)'
      : $variant === 'warning'
      ? 'var(--color-warning)'
      : 'var(--color-text)'};
`

// ─── ROI Block ─────────────────────────────────────────────────────────────

export const RoiRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border-subtle);

  &:last-child {
    border-bottom: none;
  }
`

export const RoiValue = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.02em;
`

export const RoiLabel = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  color: var(--color-text-muted);
`

export const RoiNote = styled.div`
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  color: var(--color-text-subtle);
`
