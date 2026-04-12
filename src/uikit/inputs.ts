import styled, { css } from 'styled-components'
import type { Size } from './types'

const inputSizeStyles = {
  sm: css`
    height: 36px;
    font-size: 13px;
    padding: 0 12px;
  `,
  md: css`
    height: 44px;
    font-size: 14px;
    padding: 0 16px;
  `,
  lg: css`
    height: 52px;
    font-size: 15px;
    padding: 0 20px;
  `,
}

export const Input = styled.input<{ $size?: Size; $hasIcon?: boolean }>`
  width: 100%;
  border: none;
  border-radius: var(--radius-full);
  background: var(--input-bg);
  backdrop-filter: blur(4px);
  color: var(--color-text);
  font-family: 'Outfit', sans-serif;
  outline: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.2s ease, background 0.2s ease;

  padding-left: ${({ $hasIcon }) => ($hasIcon ? '44px' : undefined)};

  ${({ $size = 'md' }) => inputSizeStyles[$size]}

  &::placeholder {
    color: var(--color-text-subtle);
  }

  &:focus {
    background: var(--input-bg-focus);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2), 0 2px 8px rgba(0, 0, 0, 0.06);
  }
`

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`

export const InputIcon = styled.span`
  position: absolute;
  left: 14px;
  display: flex;
  align-items: center;
  color: var(--color-icon);
  pointer-events: none;
`

export const TextArea = styled.textarea<{ $size?: Size }>`
  width: 100%;
  min-height: 100px;
  border: 1px solid var(--input-border);
  border-radius: var(--radius-md);
  background: var(--input-bg);
  color: var(--color-text);
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  padding: 12px 16px;
  resize: vertical;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::placeholder {
    color: var(--color-text-subtle);
  }

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  }
`
