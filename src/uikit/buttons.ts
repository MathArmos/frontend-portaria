import styled, { css } from 'styled-components';
import type { Variant, Size } from './types';

const sizeStyles = {
  sm: css`
    height: 32px;
    padding: 0 12px;
    font-size: 13px;
  `,
  md: css`
    height: 40px;
    padding: 0 20px;
    font-size: 14px;
  `,
  lg: css`
    height: 48px;
    padding: 0 28px;
    font-size: 15px;
  `,
};

const variantStyles = {
  primary: css`
    background: var(--color-primary);
    color: #ffffff;
    border: none;
    box-shadow: 0 4px 14px rgba(59, 130, 246, 0.35);

    &:hover {
      background: var(--color-primary-dark);
      box-shadow: 0 6px 20px rgba(59, 130, 246, 0.45);
      transform: translateY(-1px);
    }
  `,
  secondary: css`
    background: var(--color-surface);
    color: var(--color-text);
    border: 1px solid var(--color-border-strong);

    &:hover {
      background: var(--color-surface-raised);
      border-color: var(--color-border-strong);
    }
  `,
  ghost: css`
    background: transparent;
    color: var(--color-text-muted);
    border: none;

    &:hover {
      background: var(--color-hover-bg);
      color: var(--color-text);
    }
  `,
  danger: css`
    background: var(--color-danger);
    color: #ffffff;
    border: none;
    box-shadow: 0 4px 14px rgba(239, 68, 68, 0.35);

    &:hover {
      background: #dc2626;
      box-shadow: 0 6px 20px rgba(239, 68, 68, 0.45);
      transform: translateY(-1px);
    }
  `,
  success: css`
    background: var(--color-success);
    color: #ffffff;
    border: none;
    box-shadow: 0 4px 14px rgba(16, 185, 129, 0.3);

    &:hover {
      background: #059669;
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
      transform: translateY(-1px);
    }
  `,
};

export const Button = styled.button<{ $variant?: Variant; $size?: Size; $fullWidth?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: var(--radius-full);
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};

  ${({ $size = 'md' }) => sizeStyles[$size]}
  ${({ $variant = 'primary' }) => variantStyles[$variant]}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }
`;

export const IconButton = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  border: none;
  background: ${({ $active }) => ($active ? 'var(--color-primary)' : 'var(--color-surface)')};
  color: ${({ $active }) => ($active ? '#ffffff' : 'var(--color-text-muted)')};
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: ${({ $active }) =>
      $active ? 'var(--color-primary-dark)' : 'var(--color-surface-raised)'};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }
`;
