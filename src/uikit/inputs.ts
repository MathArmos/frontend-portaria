import styled, { css } from 'styled-components';
import type { Size } from './types';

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
};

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
  transition:
    box-shadow 0.2s ease,
    background 0.2s ease;

  padding-left: ${({ $hasIcon }) => ($hasIcon ? '44px' : undefined)};

  ${({ $size = 'md' }) => inputSizeStyles[$size]}

  &::placeholder {
    color: var(--color-text-subtle);
  }

  &:focus {
    background: var(--input-bg-focus);
    box-shadow:
      0 0 0 3px rgba(59, 130, 246, 0.2),
      0 2px 8px rgba(0, 0, 0, 0.06);
  }
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const InputIcon = styled.span`
  position: absolute;
  left: 14px;
  display: flex;
  align-items: center;
  color: var(--color-icon);
  pointer-events: none;
`;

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
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &::placeholder {
    color: var(--color-text-subtle);
  }

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  }
`;

export const Select = styled.select<{ $size?: Size }>`
  width: 100%;
  border: none;
  border-radius: var(--radius-full);
  background: var(--input-bg);
  backdrop-filter: blur(4px);
  color: var(--color-text);
  font-family: 'Outfit', sans-serif;
  outline: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition:
    box-shadow 0.2s ease,
    background 0.2s ease;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  padding-right: 40px;

  ${({ $size = 'md' }) => inputSizeStyles[$size]}

  &:focus {
    background-color: var(--input-bg-focus);
    box-shadow:
      0 0 0 3px rgba(59, 130, 246, 0.2),
      0 2px 8px rgba(0, 0, 0, 0.06);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  option {
    background: var(--color-surface);
    color: var(--color-text);
  }
`;
