import styled from 'styled-components';

export type Severity = 'red' | 'amber' | 'orange';

const SEVERITY_DOT: Record<Severity, string> = {
  red: 'var(--color-danger)',
  amber: 'var(--color-warning)',
  orange: 'oklch(0.63 0.150 48)',
};

const SEVERITY_HALO: Record<Severity, string> = {
  red: 'var(--color-danger-weak)',
  amber: 'var(--color-warning-weak)',
  orange: 'color-mix(in oklch, oklch(0.63 0.150 48) 14%, transparent)',
};

// ─── Page wrapper ──────────────────────────────────────────────────────────

export const DashboardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

// ─── Page header (eyebrow + live indicator) ────────────────────────────────

export const PageHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
`;

export const Crumb = styled.div`
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-text-muted);

  & .sep {
    margin: 0 6px;
    color: var(--color-text-subtle);
  }
  & strong {
    color: var(--color-text);
    font-weight: 500;
  }
`;

export const Live = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-text-muted);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-success);
    box-shadow: 0 0 0 4px var(--color-success-weak);
  }
`;

// ─── Block (glass surface, flatter than uikit Card) ────────────────────────

export const Block = styled.section`
  background: var(--card-bg);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-md);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
`;

// ─── Hero ──────────────────────────────────────────────────────────────────

export const HeroBlock = styled(Block)`
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 56px;
  padding: 32px 36px 30px;
  align-items: end;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

export const HeroLeft = styled.div``;

export const HeroEyebrow = styled.div`
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: 14px;
`;

export const HeroFigure = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 18px;
`;

export const HeroNumber = styled.span`
  font-family: var(--font-editorial);
  font-weight: 320;
  font-size: clamp(72px, 9vw, 108px);
  line-height: 0.86;
  letter-spacing: -0.045em;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
  font-variation-settings:
    'opsz' 144,
    'SOFT' 30,
    'wght' 320;
`;

export const HeroPercent = styled.span`
  font-family: var(--font-editorial);
  font-weight: 300;
  font-size: 0.36em;
  color: var(--color-text-muted);
  margin-left: -0.18em;
  letter-spacing: -0.02em;
`;

export const HeroMargin = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 0 0 16px 16px;
  border-left: 1px solid var(--color-border-subtle);
  align-self: stretch;
  justify-content: flex-end;
`;

export const HeroDelta = styled.div`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-success);
`;

export const HeroDeltaLabel = styled.div`
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-text-muted);
`;

export const HeroNarrative = styled.p`
  margin: 18px 0 0;
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.55;
  color: var(--color-text-muted);
  max-width: 40ch;

  & em {
    font-family: var(--font-editorial);
    font-style: italic;
    font-weight: 400;
    color: var(--color-text);
    font-variation-settings: 'SOFT' 60;
  }
`;

// ─── Hero · scale (right column) ───────────────────────────────────────────

export const ScaleBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ScaleHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 26px;
`;

export const ScaleTitle = styled.div`
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-text-muted);
`;

export const ScaleTarget = styled.div`
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--color-text-muted);
  letter-spacing: 0.06em;

  & strong {
    color: var(--color-text);
    font-weight: 500;
  }
`;

export const Scale = styled.div`
  position: relative;
  height: 36px;
  margin-bottom: 26px;
`;

export const ScaleRail = styled.div`
  position: absolute;
  top: 18px;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--color-border-strong);
`;

export const ScaleTicks = styled.div`
  position: absolute;
  top: 13px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
`;

export const ScaleTick = styled.div`
  width: 1px;
  height: 6px;
  background: var(--color-border-strong);
`;

export const ScaleAxis = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--color-text-subtle);
  letter-spacing: 0.04em;
`;

export const ScaleMeta = styled.div`
  position: absolute;
  top: 6px;
  bottom: 14px;
  width: 1px;
  left: 50%;
  background: var(--color-text-muted);
  opacity: 0.55;

  &::before {
    content: 'META';
    position: absolute;
    top: -14px;
    left: 50%;
    transform: translateX(-50%);
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.18em;
    color: var(--color-text-muted);
    white-space: nowrap;
  }
`;

export const ScaleCurrent = styled.div`
  position: absolute;
  top: 0;
  bottom: 14px;
  width: 1px;
  left: 56.67%;
  background: var(--color-text);

  &::before {
    content: '87';
    position: absolute;
    top: -22px;
    left: 50%;
    transform: translateX(-50%);
    font-family: var(--font-editorial);
    font-size: 18px;
    font-weight: 400;
    letter-spacing: -0.02em;
    color: var(--color-text);
    font-variation-settings:
      'opsz' 60,
      'SOFT' 40;
  }
`;

export const ScaleSpark = styled.div`
  margin-top: 4px;
  padding-top: 16px;
  border-top: 1px dashed var(--color-border-subtle);
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 14px;
  align-items: center;
`;

export const ScaleSparkLabel = styled.div`
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-text-muted);
`;

export const ScaleSparkEnd = styled.div`
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--color-text-muted);

  & strong {
    color: var(--color-text);
    font-weight: 500;
  }
`;

// ─── Action Queue ──────────────────────────────────────────────────────────

export const QueueBlock = styled(Block)`
  padding: 28px 36px 20px;
`;

export const QueueHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 18px;
`;

export const QueueTitle = styled.h2`
  margin: 0;
  font-family: var(--font-editorial);
  font-weight: 380;
  font-size: 26px;
  letter-spacing: -0.02em;
  color: var(--color-text);
  font-variation-settings:
    'opsz' 72,
    'SOFT' 40;
`;

export const QueueSummary = styled.div`
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--color-text-muted);
  letter-spacing: 0.04em;

  & strong {
    color: var(--color-text);
    font-weight: 500;
  }
`;

export const QueueRow = styled.button`
  width: 100%;
  display: grid;
  grid-template-columns: 14px 56px minmax(0, 1fr) auto;
  gap: 22px;
  align-items: center;
  padding: 18px 8px;
  margin: 0 -8px;
  background: transparent;
  border: 0;
  border-top: 1px solid var(--color-border-subtle);
  cursor: pointer;
  text-align: left;
  font: inherit;
  color: inherit;
  transition: background 220ms cubic-bezier(0.2, 0, 0, 1);

  &:hover {
    background: var(--color-hover-bg);
  }
  &:last-child {
    border-bottom: 1px solid var(--color-border-subtle);
  }
  &:focus-visible {
    outline: none;
    background: var(--color-hover-bg);
    box-shadow: inset 2px 0 0 var(--color-primary);
  }
`;

export const Dot = styled.span<{ $severity: Severity }>`
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $severity }) => SEVERITY_DOT[$severity]};
  box-shadow: 0 0 0 3px ${({ $severity }) => SEVERITY_HALO[$severity]};
`;

export const QueueCount = styled.div`
  font-family: var(--font-editorial);
  font-weight: 360;
  font-size: 30px;
  line-height: 1;
  letter-spacing: -0.02em;
  text-align: right;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
  font-variation-settings:
    'opsz' 72,
    'SOFT' 30;
`;

export const QueueBody = styled.div`
  min-width: 0;
`;

export const QueueLabel = styled.div`
  font-family: var(--font-sans);
  font-size: 14.5px;
  font-weight: 500;
  color: var(--color-text);
  margin-bottom: 5px;
  letter-spacing: -0.005em;
  line-height: 1.35;
`;

export const QueueDetail = styled.div`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  color: var(--color-text-muted);
  letter-spacing: 0.02em;
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  & .sep {
    color: var(--color-text-subtle);
    margin: 0 7px;
  }
  & .ink {
    color: var(--color-text);
  }
`;

export const QueueAction = styled.span`
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-text-subtle);
  display: inline-flex;
  align-items: center;
  gap: 8px;

  &::after {
    content: '→';
    font-family: var(--font-mono);
    font-size: 11px;
    transition: transform 220ms cubic-bezier(0.2, 0, 0, 1);
  }

  ${QueueRow}:hover & {
    color: var(--color-text);
  }
  ${QueueRow}:hover &::after {
    transform: translateX(3px);
  }
`;

// ─── Diagnostic row ────────────────────────────────────────────────────────

export const DiagBlock = styled(Block)`
  display: grid;
  grid-template-columns: 1fr 1fr 1.15fr;
  padding: 28px 36px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

export const DiagCol = styled.div`
  padding: 0 32px;
  border-right: 1px solid var(--color-border-subtle);
  min-width: 0;

  &:first-child {
    padding-left: 0;
  }
  &:last-child {
    padding-right: 0;
    border-right: none;
  }

  @media (max-width: 1100px) {
    padding: 20px 0;
    border-right: none;
    border-bottom: 1px solid var(--color-border-subtle);
    &:last-child {
      border-bottom: none;
    }
  }
`;

export const DiagLabel = styled.div`
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: 18px;
`;

export const DiagValue = styled.div`
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-bottom: 16px;
`;

export const DiagNumber = styled.div`
  font-family: var(--font-editorial);
  font-weight: 340;
  font-size: 38px;
  line-height: 0.95;
  letter-spacing: -0.025em;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
  font-variation-settings:
    'opsz' 72,
    'SOFT' 40;
`;

export const DiagUnit = styled.span`
  font-family: var(--font-editorial);
  font-size: 0.55em;
  color: var(--color-text-muted);
  margin-left: -0.06em;
`;

export const DiagDelta = styled.span<{ $tone?: 'good' | 'bad' | 'mute' }>`
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  font-weight: 600;
  color: ${({ $tone = 'good' }) =>
    $tone === 'good'
      ? 'var(--color-success)'
      : $tone === 'bad'
        ? 'var(--color-danger)'
        : 'var(--color-text-muted)'};
`;

export const DiagFoot = styled.div`
  margin-top: 8px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--color-text-muted);
  letter-spacing: 0.04em;
  display: flex;
  justify-content: space-between;
  gap: 8px;
`;

// ─── Diagnostic · escalation bars ──────────────────────────────────────────

export const DiagBars = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 4px;
`;

export const DiagBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const DiagBarRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 10.5px;
  letter-spacing: 0.04em;
`;

export const DiagBarName = styled.span`
  color: var(--color-text);
  font-weight: 500;
`;

export const DiagBarPct = styled.span`
  color: var(--color-text);
`;

export const DiagBarTrack = styled.div`
  height: 3px;
  background: var(--color-border-subtle);
  position: relative;
  overflow: hidden;
`;

export const DiagBarFill = styled.div<{ $pct: number; $shade?: 0 | 1 | 2 | 3 }>`
  position: absolute;
  inset: 0 auto 0 0;
  width: ${({ $pct }) => $pct}%;
  background: ${({ $shade = 0 }) =>
    $shade === 0
      ? 'var(--color-text)'
      : $shade === 1
        ? 'oklch(0.42 0.012 60)'
        : $shade === 2
          ? 'oklch(0.58 0.010 60)'
          : 'oklch(0.74 0.008 60)'};
`;

// ─── Footnote ──────────────────────────────────────────────────────────────

export const Footnote = styled.div`
  margin-top: 8px;
  padding: 12px 4px 0;
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.04em;
  color: var(--color-text-subtle);
`;
