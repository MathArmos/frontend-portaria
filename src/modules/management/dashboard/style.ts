import styled, { keyframes, css } from 'styled-components'

export type MetricStatus = 'ok' | 'warning' | 'critical'
export type Period = 'today' | '7d' | '30d'

const STATUS_COLORS: Record<MetricStatus, string> = {
  ok:       'var(--color-success)',
  warning:  'var(--color-warning)',
  critical: 'var(--color-danger)',
}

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

// ─── Header ────────────────────────────────────────────────────────────────

export const PageHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: flex-end;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const PageTitle = styled.h1`
  margin: 0;
  font-family: var(--font-sans);
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.1;
  color: var(--color-text);
`

export const PageSubtitle = styled.p`
  margin: 0;
  font-family: var(--font-sans);
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--color-text-subtle);
`

export const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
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
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, transform 0.1s;
  background: ${({ $active }) => ($active ? 'var(--color-primary)' : 'transparent')};
  color: ${({ $active }) => ($active ? '#fff' : 'var(--color-text-muted)')};

  &:hover {
    background: ${({ $active }) =>
      $active ? 'var(--color-primary-dark)' : 'var(--color-hover-bg)'};
    color: ${({ $active }) => ($active ? '#fff' : 'var(--color-text)')};
  }

  &:active {
    transform: scale(0.97);
  }
`

// ─── Condo Selector ────────────────────────────────────────────────────────

export const CondoSelect = styled.select`
  height: 34px;
  padding: 0 32px 0 12px;
  border: 1px solid var(--card-border);
  border-radius: var(--radius-sm);
  background-color: var(--card-bg);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  appearance: none;
  color: var(--color-text);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: var(--color-primary);
  }
`

// ─── Section Label ─────────────────────────────────────────────────────────

export const SectionLabel = styled.h2`
  margin: 0 0 -12px;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.09em;
  color: var(--color-text-subtle);
  text-transform: uppercase;
`

// ─── Layer 1 — KPI Strip ───────────────────────────────────────────────────

export const KpiStrip = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr 1fr;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-md);
  overflow: hidden;

  @media (max-width: 900px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`

export const KpiCell = styled.div<{ $status: MetricStatus }>`
  position: relative;
  padding: 22px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border-right: 1px solid var(--color-border-subtle);

  &:last-child {
    border-right: none;
  }

  &::before {
    content: '';
    position: absolute;
    top: 22px;
    left: 0;
    width: 2px;
    height: 22px;
    background: ${({ $status }) => STATUS_COLORS[$status]};
    opacity: ${({ $status }) => ($status === 'ok' ? 0 : 1)};
    transition: opacity 0.3s;
  }
`

export const KpiTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const KpiLabel = styled.div`
  font-family: var(--font-sans);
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

export const DisplayNum = styled.div`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 34px;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1;
  color: var(--color-text);
`

export const KpiMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const MonoSm = styled.span`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  color: var(--color-text-subtle);
`

export const Trend = styled.span<{ $positive?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  font-weight: 600;
  color: ${({ $positive }) =>
    $positive ? 'var(--color-success)' : 'var(--color-danger)'};
`

// ─── Shared block card ─────────────────────────────────────────────────────

export const Block = styled.section`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-md);
  padding: 22px 26px;
`

export const BlockHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 12px;
  flex-wrap: wrap;
`

export const BlockTitle = styled.h3`
  margin: 0;
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  letter-spacing: -0.005em;
`

export const ChartLegend = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
`

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-sans);
  font-size: 11px;
  color: var(--color-text-muted);
`

export const LegendLine = styled.div<{ $color: string; $dashed?: boolean }>`
  width: 18px;
  height: 2px;
  border-radius: 1px;
  background: ${({ $color, $dashed }) =>
    $dashed
      ? `repeating-linear-gradient(to right, ${$color} 0, ${$color} 4px, transparent 4px, transparent 8px)`
      : $color};
`

// ─── Layer 2 — Middle Row (2fr 1fr) ───────────────────────────────────────

export const MiddleRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;

  @media (max-width: 900px) { grid-template-columns: 1fr; }
`

// ─── Ranking ───────────────────────────────────────────────────────────────

export const RankingColHeaders = styled.div`
  display: grid;
  grid-template-columns: 22px 1fr 58px 44px 44px;
  gap: 8px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-border-subtle);
  font-family: var(--font-sans);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-subtle);
`

export const RankingRow = styled.div<{ $alert?: boolean }>`
  display: grid;
  grid-template-columns: 22px 1fr 58px 44px 44px;
  gap: 8px;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border-subtle);
  align-items: center;
  background: ${({ $alert }) => ($alert ? 'var(--color-danger-bg)' : 'transparent')};

  &:last-child {
    border-bottom: none;
  }
`

export const RankingRank = styled.div`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  font-weight: 500;
  color: var(--color-text-subtle);
  text-align: center;
`

export const RankingName = styled.div`
  font-family: var(--font-sans);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const RankingCell = styled.div<{ $alert?: boolean }>`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  font-weight: 500;
  text-align: right;
  color: ${({ $alert }) => ($alert ? 'var(--color-danger)' : 'var(--color-text)')};
`

// ─── Layer 3 — Bottom Row (2fr 1fr) ───────────────────────────────────────

export const BottomRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;

  @media (max-width: 900px) { grid-template-columns: 1fr; }
`

export const BottomRight = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

// ─── Occurrences Table ─────────────────────────────────────────────────────

export const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`

export const Th = styled.th`
  text-align: left;
  padding: 0 0 10px;
  font-family: var(--font-sans);
  font-size: 10.5px;
  font-weight: 500;
  color: var(--color-text-subtle);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--color-border-subtle);
`

export const Tr = styled.tr`
  border-bottom: 1px solid var(--color-border-subtle);
  &:last-child { border-bottom: none; }
`

export const Td = styled.td`
  padding: 12px 0;
  font-family: var(--font-sans);
  font-size: 12.5px;
  color: var(--color-text);
  vertical-align: middle;
`

export const TdMono = styled.td`
  padding: 12px 0;
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  color: var(--color-text-muted);
  vertical-align: middle;
`

export const OccStatusBadge = styled.span<{ $status: string }>`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 500;
  background: ${({ $status }) =>
    $status === 'OPEN' ? 'var(--color-danger-weak)' : 'var(--color-primary-weak)'};
  color: ${({ $status }) =>
    $status === 'OPEN' ? 'var(--color-danger)' : 'var(--color-primary)'};
`

export const TimeOpen = styled.span<{ $urgent?: boolean }>`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  font-weight: 500;
  color: ${({ $urgent }) =>
    $urgent ? 'var(--color-warning)' : 'var(--color-text-muted)'};
`

// ─── Access Stats ──────────────────────────────────────────────────────────

export const StatRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 11px 0;
  border-bottom: 1px solid var(--color-border-subtle);
  &:last-child { border-bottom: none; }
`

export const StatLabel = styled.div`
  font-family: var(--font-sans);
  font-size: 12.5px;
  color: var(--color-text-muted);
`

export const StatValue = styled.div<{ $variant?: 'default' | 'danger' | 'warning' }>`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.015em;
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
  &:last-child { border-bottom: none; }
`

export const RoiValue = styled.div`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 22px;
  font-weight: 600;
  color: var(--color-text);
  letter-spacing: -0.025em;
`

export const RoiLabel = styled.div`
  font-family: var(--font-sans);
  font-size: 12px;
  color: var(--color-text-muted);
`

export const RoiNote = styled.div`
  font-family: var(--font-sans);
  font-size: 11px;
  color: var(--color-text-subtle);
`
