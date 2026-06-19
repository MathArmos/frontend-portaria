import React, { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Check } from 'lucide-react';
import type { Occurrence } from '@/shared/types/domain';

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(24px) translateX(-50%); }
  to   { opacity: 1; transform: translateY(0) translateX(-50%); }
`;

const ToastWrap = styled.div`
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 200;
  background: #0f172a;
  color: #fff;
  padding: 14px 20px;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255, 255, 255, 0.06);
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 500;
  box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
  animation: ${slideUp} 0.5s cubic-bezier(0.32, 0.72, 0, 1);

  [data-theme='dark'] & {
    background: #1f2937;
    border-color: rgba(255, 255, 255, 0.08);
  }
`;

const CheckBubble = styled.div`
  width: 26px;
  height: 26px;
  border-radius: var(--radius-full);
  background: var(--color-success);
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

interface ToastProps {
  occurrence: Occurrence;
  onDismiss: () => void;
  durationMs?: number;
}

const OccurrenceToast: React.FC<ToastProps> = ({ occurrence, onDismiss, durationMs = 4500 }) => {
  useEffect(() => {
    const t = window.setTimeout(onDismiss, durationMs);
    return () => window.clearTimeout(t);
  }, [onDismiss, durationMs]);

  return (
    <ToastWrap role="status" aria-live="polite">
      <CheckBubble>
        <Check size={14} color="#fff" strokeWidth={2.5} />
      </CheckBubble>
      Ocorrência <b style={{ marginLeft: 2 }}>{occurrence.id}</b> registrada com sucesso.
    </ToastWrap>
  );
};

export default OccurrenceToast;
