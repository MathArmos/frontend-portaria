import styled from 'styled-components'
import type { Weight, Align } from './types'

const weightMap: Record<NonNullable<Weight>, number> = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
}

// ─── Headings ──────────────────────────────────────────────────────────────

export const Heading = styled.h2<{
  $size?: 'xl' | 'lg' | 'md' | 'sm'
  $weight?: Weight
  $align?: Align
  $color?: string
}>`
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-weight: ${({ $weight = 'semibold' }) => weightMap[$weight]};
  text-align: ${({ $align }) => $align ?? 'left'};
  color: ${({ $color }) => $color ?? 'var(--color-text)'};
  line-height: 1.3;

  font-size: ${({ $size = 'lg' }) =>
    $size === 'xl' ? '28px' :
    $size === 'lg' ? '22px' :
    $size === 'md' ? '18px' :
    '15px'};
`

// ─── Body Text ─────────────────────────────────────────────────────────────

export const Text = styled.p<{
  $size?: 'sm' | 'md' | 'lg'
  $weight?: Weight
  $color?: string
  $align?: Align
}>`
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-weight: ${({ $weight = 'normal' }) => weightMap[$weight]};
  color: ${({ $color }) => $color ?? 'var(--color-text)'};
  text-align: ${({ $align }) => $align ?? 'left'};
  line-height: 1.6;

  font-size: ${({ $size = 'md' }) =>
    $size === 'lg' ? '16px' :
    $size === 'md' ? '14px' :
    '12px'};
`

export const TextMuted = styled(Text)`
  color: var(--color-text-muted);
`

// ─── Label ─────────────────────────────────────────────────────────────────

export const Label = styled.label<{ $size?: 'sm' | 'md'; $weight?: Weight }>`
  display: block;
  font-family: 'Outfit', sans-serif;
  font-size: ${({ $size = 'md' }) => ($size === 'sm' ? '12px' : '13px')};
  font-weight: ${({ $weight = 'medium' }) => weightMap[$weight]};
  color: var(--color-label);
  margin-bottom: 6px;
`

// ─── Caption ───────────────────────────────────────────────────────────────

export const Caption = styled.span<{ $color?: string }>`
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 400;
  color: ${({ $color }) => $color ?? 'var(--color-text-subtle)'};
  letter-spacing: 0.02em;
`

// ─── Badge ─────────────────────────────────────────────────────────────────

export const Badge = styled.span<{ $color?: string; $bg?: string }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 11px;
  font-weight: 600;
  font-family: 'Outfit', sans-serif;
  letter-spacing: 0.03em;
  color: ${({ $color }) => $color ?? '#ffffff'};
  background: ${({ $bg }) => $bg ?? 'var(--color-primary)'};
`
