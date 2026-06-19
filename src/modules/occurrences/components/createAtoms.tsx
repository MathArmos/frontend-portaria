import React from 'react';
import styled from 'styled-components';
import { ATENDENTES, type FieldSpec } from '../config/occurrenceTypes';

// ─── Eyebrow — uppercase micro-tag ───────────────────────────────────────────

export const Eyebrow = styled.div<{ $tone?: string; $fg?: string }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: var(--radius-full);
  background: ${({ $tone }) => $tone || 'rgba(59, 130, 246, 0.08)'};
  color: ${({ $fg }) => $fg || 'var(--color-primary)'};
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
`;

// ─── Field label + hint/error + children ────────────────────────────────────

const FieldBlockRoot = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabel = styled.div`
  font-size: 12.5px;
  font-weight: 500;
  color: var(--color-label);
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

const RequiredDot = styled.span`
  color: var(--color-danger);
  font-size: 10px;
`;

const FieldHint = styled.div`
  font-size: 11.5px;
  color: var(--color-text-subtle);
`;

const FieldError = styled.div`
  font-size: 11.5px;
  color: var(--color-danger);
  font-weight: 500;
`;

export const FieldBlock: React.FC<{
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}> = ({ label, hint, required, error, children }) => (
  <FieldBlockRoot>
    <FieldLabel>
      {label}
      {required && <RequiredDot>●</RequiredDot>}
    </FieldLabel>
    {children}
    {hint && !error && <FieldHint>{hint}</FieldHint>}
    {error && <FieldError>{error}</FieldError>}
  </FieldBlockRoot>
);

// ─── Pilled input ───────────────────────────────────────────────────────────

export const PillInput = styled.input`
  width: 100%;
  border: none;
  border-radius: var(--radius-full);
  background: var(--input-bg);
  color: var(--color-text);
  font-family: inherit;
  outline: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  height: 44px;
  padding: 0 16px;
  font-size: 14px;
  transition:
    box-shadow 0.2s var(--transition-main),
    background 0.2s var(--transition-main);

  &:focus {
    background: var(--input-bg-focus);
    box-shadow:
      0 0 0 3px rgba(59, 130, 246, 0.2),
      0 2px 8px rgba(0, 0, 0, 0.06);
  }

  &::placeholder {
    color: var(--color-text-subtle);
  }
`;

export const BoxTextarea = styled.textarea`
  width: 100%;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  background: var(--input-bg);
  color: var(--color-text);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.5;
  padding: 12px 16px;
  resize: vertical;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  }

  &::placeholder {
    color: var(--color-text-subtle);
  }
`;

// ─── Radio row — pill chips horizontal ──────────────────────────────────────

const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Chip = styled.button<{ $selected?: boolean }>`
  padding: 8px 16px;
  border-radius: var(--radius-full);
  border: 1px solid
    ${({ $selected }) => ($selected ? 'var(--color-primary)' : 'var(--color-border-subtle)')};
  background: ${({ $selected }) =>
    $selected ? 'rgba(59, 130, 246, 0.08)' : 'var(--color-surface)'};
  color: ${({ $selected }) => ($selected ? 'var(--color-primary)' : 'var(--color-text)')};
  font-weight: ${({ $selected }) => ($selected ? 600 : 500)};
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s var(--transition-main);
`;

export const RadioChips: React.FC<{
  options: string[];
  value?: string;
  onChange: (v: string) => void;
}> = ({ options, value, onChange }) => (
  <ChipRow>
    {options.map((opt) => (
      <Chip key={opt} type="button" $selected={value === opt} onClick={() => onChange(opt)}>
        {opt}
      </Chip>
    ))}
  </ChipRow>
);

// ─── Multi-check — stacked list with checkbox squares ───────────────────────

const MultiList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const MultiRow = styled.label<{ $checked?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  border: 1px solid
    ${({ $checked }) => ($checked ? 'var(--color-primary)' : 'var(--color-border-subtle)')};
  background: ${({ $checked }) => ($checked ? 'rgba(59, 130, 246, 0.06)' : 'var(--color-surface)')};
  cursor: pointer;
  font-size: 13.5px;
  color: var(--color-text);
  transition: all 0.2s var(--transition-main);
`;

const CheckBox = styled.span<{ $checked?: boolean }>`
  width: 18px;
  height: 18px;
  border-radius: 6px;
  border: 1.5px solid
    ${({ $checked }) => ($checked ? 'var(--color-primary)' : 'var(--color-border-strong)')};
  background: ${({ $checked }) => ($checked ? 'var(--color-primary)' : 'transparent')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s var(--transition-main);

  svg {
    display: block;
  }
`;

export const MultiCheck: React.FC<{
  options: string[];
  value?: string[];
  onChange: (v: string[]) => void;
}> = ({ options, value = [], onChange }) => {
  const toggle = (opt: string) => {
    const has = value.includes(opt);
    onChange(has ? value.filter((v) => v !== opt) : [...value, opt]);
  };
  return (
    <MultiList>
      {options.map((opt) => {
        const checked = value.includes(opt);
        return (
          <MultiRow key={opt} $checked={checked} onClick={() => toggle(opt)}>
            <CheckBox $checked={checked}>
              {checked && (
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6.5L5 9L10 3"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </CheckBox>
            {opt}
          </MultiRow>
        );
      })}
    </MultiList>
  );
};

// ─── Vehicle sub-form (marca / modelo / cor / placa) ────────────────────────

const VehicleGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

interface VehicleValue {
  marca?: string;
  modelo?: string;
  cor?: string;
  placa?: string;
}

const VehicleFields: React.FC<{
  value: VehicleValue;
  onChange: (v: VehicleValue) => void;
}> = ({ value, onChange }) => {
  const set = (k: keyof VehicleValue, val: string) => onChange({ ...value, [k]: val });
  return (
    <VehicleGrid>
      <PillInput
        value={value.marca ?? ''}
        onChange={(e) => set('marca', e.target.value)}
        placeholder="Marca (Honda, VW...)"
      />
      <PillInput
        value={value.modelo ?? ''}
        onChange={(e) => set('modelo', e.target.value)}
        placeholder="Modelo (HR-V, Jetta)"
      />
      <PillInput
        value={value.cor ?? ''}
        onChange={(e) => set('cor', e.target.value)}
        placeholder="Cor"
      />
      <PillInput
        value={value.placa ?? ''}
        onChange={(e) => set('placa', e.target.value)}
        placeholder="Placa (RNP4C82)"
      />
    </VehicleGrid>
  );
};

// ─── Dynamic field renderer ─────────────────────────────────────────────────

export const DynField: React.FC<{
  field: FieldSpec;
  value: unknown;
  onChange: (v: unknown) => void;
  error?: string;
}> = ({ field, value, onChange, error }) => {
  const common = { label: field.label, hint: field.hint, required: field.required, error };

  if (field.kind === 'text' || field.kind === 'apt' || field.kind === 'datetime') {
    const type = field.kind === 'datetime' ? 'datetime-local' : 'text';
    const placeholder = field.kind === 'apt' ? 'Apt 402 · Bl A' : '';
    return (
      <FieldBlock {...common}>
        <PillInput
          type={type}
          value={(value as string) ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      </FieldBlock>
    );
  }

  if (field.kind === 'textarea') {
    return (
      <FieldBlock {...common}>
        <BoxTextarea
          value={(value as string) ?? ''}
          onChange={(e) => onChange(e.target.value)}
          rows={field.rows ?? 3}
        />
      </FieldBlock>
    );
  }

  if (field.kind === 'radio') {
    return (
      <FieldBlock {...common}>
        <RadioChips options={field.options ?? []} value={value as string} onChange={onChange} />
      </FieldBlock>
    );
  }

  if (field.kind === 'multi-check') {
    return (
      <FieldBlock {...common}>
        <MultiCheck
          options={field.options ?? []}
          value={Array.isArray(value) ? (value as string[]) : []}
          onChange={onChange}
        />
      </FieldBlock>
    );
  }

  if (field.kind === 'atendente') {
    return (
      <FieldBlock {...common}>
        <RadioChips options={ATENDENTES} value={value as string} onChange={onChange} />
      </FieldBlock>
    );
  }

  if (field.kind === 'veiculo') {
    return (
      <FieldBlock {...common}>
        <VehicleFields value={(value as VehicleValue) ?? {}} onChange={onChange} />
      </FieldBlock>
    );
  }

  return null;
};

// ─── Field spans which columns in the grid ──────────────────────────────────
export const isFullWidthField = (kind: FieldSpec['kind']): boolean =>
  kind === 'textarea' || kind === 'multi-check' || kind === 'veiculo' || kind === 'atendente';
