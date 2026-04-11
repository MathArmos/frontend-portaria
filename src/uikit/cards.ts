import styled from 'styled-components'
import type { Rounded } from './types'

const roundedMap: Record<NonNullable<Rounded>, string> = {
  none: '0px',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  full: 'var(--radius-full)',
}

export const Card = styled.div<{ $rounded?: Rounded; $padding?: number; $hoverable?: boolean }>`
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.06),
    0 1px 4px rgba(0, 0, 0, 0.04);
  border-radius: ${({ $rounded = 'lg' }) => roundedMap[$rounded]};
  padding: ${({ $padding }) => ($padding !== undefined ? `${$padding}px` : '24px')};
  transition: ${({ $hoverable }) =>
    $hoverable ? 'transform 0.2s ease, box-shadow 0.2s ease' : 'none'};

  ${({ $hoverable }) =>
    $hoverable &&
    `
    cursor: pointer;
    &:hover {
      transform: translateY(-2px);
      box-shadow:
        0 8px 24px rgba(0, 0, 0, 0.1),
        0 2px 8px rgba(0, 0, 0, 0.06);
    }
  `}
`

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(148, 163, 184, 0.2);
`
