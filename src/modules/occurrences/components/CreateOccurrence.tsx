import React, { useState } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';
import {
  OCCURRENCE_TYPES,
  FIELD_SCHEMAS,
  BENTO_LAYOUT,
  TONE_STYLES,
  SAMPLE_PAYLOAD,
  typeMeta,
  type OccurrenceTypeId,
} from '../config/occurrenceTypes';
import { DynField, Eyebrow, isFullWidthField } from './createAtoms';

// ─── Overlay + panel ────────────────────────────────────────────────────────

const fadeIn = keyframes`
  from { opacity: 0; } to { opacity: 1; }
`;
const slideUpCenter = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Scrim = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  background: var(--overlay-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  animation: ${fadeIn} 0.25s var(--transition-main);
`;

const Panel = styled.div`
  width: 100%;
  max-width: 920px;
  max-height: calc(100vh - 64px);
  background: var(--modal-bg);
  border: 1px solid var(--modal-border);
  border-radius: 32px;
  box-shadow: 0 32px 64px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 32px;
  overflow-y: auto;
  animation: ${slideUpCenter} 0.4s cubic-bezier(0.32, 0.72, 0, 1);
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
`;

const TitleBlock = styled.div`
  flex: 1;
`;

const Title = styled.div`
  font-size: 30px;
  font-weight: 600;
  color: var(--color-text);
  letter-spacing: -0.035em;
  margin-top: 10px;
`;

const Subtitle = styled.div`
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: 6px;
`;

const CloseBtn = styled.button`
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  border: none;
  background: var(--color-surface);
  color: var(--color-text-muted);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.2s var(--transition-main);

  &:hover {
    color: var(--color-text);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
`;

// ─── Bento selector ─────────────────────────────────────────────────────────

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 100px;
  gap: 12px;
  margin-top: 24px;
`;

const toneCss = (accent: string, tint: string) => css`
  &:hover {
    transform: translateY(-2px);
    border-color: ${accent};
    box-shadow: 0 14px 28px -10px ${tint};
  }
`;

const BentoTile = styled.button<{
  $col: string;
  $row: string;
  $accent: string;
  $tint: string;
  $i: number;
}>`
  grid-column: ${({ $col }) => $col};
  grid-row: ${({ $row }) => $row};
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: 20px;
  padding: 18px;
  cursor: pointer;
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  font-family: inherit;
  animation: ${fadeInUp} 0.45s var(--transition-main) both;
  animation-delay: ${({ $i }) => $i * 40}ms;
  transition: all 0.3s cubic-bezier(0.32, 0.72, 0, 1);

  ${({ $accent, $tint }) => toneCss($accent, $tint)}

  &::before {
    content: '';
    position: absolute;
    top: -40px;
    right: -40px;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: ${({ $tint }) => $tint};
    pointer-events: none;
  }
`;

const TileDot = styled.div<{ $accent: string; $tint: string }>`
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: ${({ $tint }) => $tint};
  color: ${({ $accent }) => $accent};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 1;

  &::after {
    content: '';
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({ $accent }) => $accent};
  }
`;

const TileCat = styled.div<{ $accent: string }>`
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ $accent }) => $accent};
  margin-bottom: 4px;
`;

const TileLabel = styled.div<{ $big?: boolean }>`
  font-size: ${({ $big }) => ($big ? 17 : 14)}px;
  font-weight: 600;
  color: var(--color-text);
  letter-spacing: -0.01em;
  line-height: 1.3;
  z-index: 1;
  position: relative;
`;

interface BentoSelectorProps {
  onPick: (id: OccurrenceTypeId) => void;
  onClose: () => void;
}

const BentoSelector: React.FC<BentoSelectorProps> = ({ onPick, onClose }) => (
  <>
    <HeaderRow>
      <TitleBlock>
        <Eyebrow>Nova ocorrência · passo 1 de 2</Eyebrow>
        <Title>Escolha o tipo de ocorrência.</Title>
        <Subtitle>Tiles maiores são fluxos mais frequentes nos últimos 30 dias.</Subtitle>
      </TitleBlock>
      <CloseBtn type="button" onClick={onClose} aria-label="Fechar">
        <X size={18} />
      </CloseBtn>
    </HeaderRow>

    <BentoGrid>
      {OCCURRENCE_TYPES.map((t, i) => {
        const layout = BENTO_LAYOUT[t.id];
        const tone = TONE_STYLES[layout.tone];
        return (
          <BentoTile
            key={t.id}
            type="button"
            onClick={() => onPick(t.id)}
            $col={layout.col}
            $row={layout.row}
            $accent={tone.accent}
            $tint={tone.tint}
            $i={i}
          >
            <TileDot $accent={tone.accent} $tint={tone.tint} />
            <div style={{ zIndex: 1, position: 'relative' }}>
              <TileCat $accent={tone.accent}>{t.cat}</TileCat>
              <TileLabel $big={layout.row === 'span 2'}>{t.label}</TileLabel>
            </div>
          </BentoTile>
        );
      })}
    </BentoGrid>
  </>
);

// ─── Form step ──────────────────────────────────────────────────────────────

const TypeBanner = styled.div<{ $accent: string; $tint: string }>`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  margin-top: 12px;
  border-radius: var(--radius-md);
  background: ${({ $tint }) => $tint};
  border: 1px solid ${({ $accent }) => $accent}30;
  animation: ${slideDown} 0.5s cubic-bezier(0.32, 0.72, 0, 1) both;
`;

const TypeBannerIcon = styled.div<{ $accent: string }>`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--color-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ $accent }) => $accent};

  &::after {
    content: '';
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({ $accent }) => $accent};
  }
`;

const TypeBannerText = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const TypeBannerCat = styled.div`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text-muted);
`;

const TypeBannerLabel = styled.div`
  font-size: 17px;
  font-weight: 600;
  color: var(--color-text);
`;

const ChangeTypeBtn = styled.button`
  padding: 8px 14px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  font-size: 12.5px;
  font-family: inherit;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s var(--transition-main);

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const FormBezel = styled.div`
  margin-top: 24px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--color-border);
  border-radius: 32px;
  padding: 8px;
  box-shadow: var(--glass-shadow);
`;

const FormInner = styled.div`
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: 24px;
  padding: 30px;
`;

const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
`;

const FieldCell = styled.div<{ $full?: boolean; $i: number }>`
  grid-column: ${({ $full }) => ($full ? '1 / -1' : 'auto')};
  animation: ${fadeInUp} 0.45s cubic-bezier(0.32, 0.72, 0, 1) both;
  animation-delay: ${({ $i }) => $i * 55}ms;
`;

const FooterRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  gap: 12px;
  flex-wrap: wrap;
`;

const DraftPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: var(--radius-full);
  background: rgba(245, 158, 11, 0.1);
  color: var(--color-warning);
  font-size: 11.5px;
  font-weight: 600;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-warning);
  }
`;

const FooterActions = styled.div`
  display: flex;
  gap: 10px;
`;

const GhostBtn = styled.button`
  border-radius: var(--radius-full);
  border: none;
  padding: 0 22px;
  height: 44px;
  background: transparent;
  color: var(--color-text-muted);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s var(--transition-main);

  &:hover:not(:disabled) {
    background: var(--color-hover-bg);
    color: var(--color-text);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PrimaryPillBtn = styled.button<{ $iconSlot?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: var(--radius-full);
  border: none;
  padding: ${({ $iconSlot }) => ($iconSlot ? '6px 8px 6px 22px' : '0 22px')};
  height: 44px;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  color: #fff;
  background: var(--color-primary);
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(59, 130, 246, 0.35);
  transition:
    transform 0.15s cubic-bezier(0.32, 0.72, 0, 1),
    box-shadow 0.2s var(--transition-main),
    background 0.2s var(--transition-main);

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    background: var(--color-primary-dark);
    box-shadow: 0 6px 20px rgba(59, 130, 246, 0.45);
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none;
  }
`;

const TrailingSlot = styled.span`
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.18);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);

  ${PrimaryPillBtn}:hover & {
    transform: translate(3px, -1px) scale(1.05);
  }
`;

interface FormStepProps {
  typeId: OccurrenceTypeId;
  onBack: () => void;
  onSubmit: (payload: {
    typeId: OccurrenceTypeId;
    values: Record<string, unknown>;
    reason: string;
  }) => void;
  onClose: () => void;
}

const FormStep: React.FC<FormStepProps> = ({ typeId, onBack, onSubmit, onClose }) => {
  const [values, setValues] = useState<Record<string, unknown>>(SAMPLE_PAYLOAD[typeId] ?? {});
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [submitting, setSubmitting] = useState(false);

  const schema = FIELD_SCHEMAS[typeId];
  const meta = typeMeta(typeId)!;
  const tone = TONE_STYLES[BENTO_LAYOUT[typeId].tone];

  const submit = () => {
    const next: Record<string, string | undefined> = {};
    schema.forEach((f) => {
      if (f.required) {
        const v = values[f.id];
        if (v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)) {
          next[f.id] = 'Campo obrigatório';
        }
      }
    });
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      onSubmit({ typeId, values, reason: meta.label });
    }, 700);
  };

  return (
    <>
      <HeaderRow>
        <TitleBlock>
          <Eyebrow>Nova ocorrência · passo 2 de 2</Eyebrow>
          <TypeBanner $accent={tone.accent} $tint={tone.tint}>
            <TypeBannerIcon $accent={tone.accent} />
            <TypeBannerText>
              <TypeBannerCat>{meta.cat}</TypeBannerCat>
              <TypeBannerLabel>{meta.label}</TypeBannerLabel>
            </TypeBannerText>
            <ChangeTypeBtn type="button" onClick={onBack} disabled={submitting}>
              <ArrowLeft size={12} />
              Trocar tipo
            </ChangeTypeBtn>
          </TypeBanner>
        </TitleBlock>
        <CloseBtn type="button" onClick={onClose} aria-label="Fechar" style={{ marginTop: 40 }}>
          <X size={18} />
        </CloseBtn>
      </HeaderRow>

      <FormBezel>
        <FormInner>
          <FieldGrid>
            {schema.map((field, i) => (
              <FieldCell key={field.id} $full={isFullWidthField(field.kind)} $i={i}>
                <DynField
                  field={field}
                  value={values[field.id]}
                  onChange={(v) => {
                    setValues((prev) => ({ ...prev, [field.id]: v }));
                    setErrors((prev) => ({ ...prev, [field.id]: undefined }));
                  }}
                  error={errors[field.id]}
                />
              </FieldCell>
            ))}
          </FieldGrid>
        </FormInner>
      </FormBezel>

      <FooterRow>
        <DraftPill>Rascunho · salvo automaticamente</DraftPill>
        <FooterActions>
          <GhostBtn type="button" onClick={onBack} disabled={submitting}>
            Voltar
          </GhostBtn>
          <PrimaryPillBtn
            type="button"
            onClick={submit}
            disabled={submitting}
            $iconSlot={!submitting}
          >
            <span>{submitting ? 'Registrando…' : 'Registrar ocorrência'}</span>
            {!submitting && (
              <TrailingSlot>
                <ArrowRight size={14} />
              </TrailingSlot>
            )}
          </PrimaryPillBtn>
        </FooterActions>
      </FooterRow>
    </>
  );
};

// ─── Root ───────────────────────────────────────────────────────────────────

export interface CreateOccurrencePayload {
  typeId: OccurrenceTypeId;
  reason: string;
  values: Record<string, unknown>;
}

interface CreateOccurrenceProps {
  onClose: () => void;
  onSave: (payload: CreateOccurrencePayload) => void;
}

const CreateOccurrence: React.FC<CreateOccurrenceProps> = ({ onClose, onSave }) => {
  const [typeId, setTypeId] = useState<OccurrenceTypeId | null>(null);

  return (
    <Scrim onClick={onClose}>
      <Panel onClick={(e) => e.stopPropagation()}>
        {typeId === null ? (
          <BentoSelector onPick={setTypeId} onClose={onClose} />
        ) : (
          <FormStep
            typeId={typeId}
            onBack={() => setTypeId(null)}
            onSubmit={onSave}
            onClose={onClose}
          />
        )}
      </Panel>
    </Scrim>
  );
};

export default CreateOccurrence;
