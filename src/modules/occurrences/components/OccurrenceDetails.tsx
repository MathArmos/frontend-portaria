import React, { useState } from 'react';
import { Overlay, ModalPanel, ModalHeader, ModalBody, ModalFooter } from '@/uikit';
import { Heading, TextArea, Button } from '@/uikit';
import {
  OriginTag,
  StatusBadge,
  SectionLabel,
  InfoName,
  InfoSub,
  EmptyAttachments,
  AttachmentsGrid,
  AttachmentItem,
  ConfirmBanner,
} from '../style';
import { formatStatus } from '@/shared/utils/occurrences';
import type { Occurrence } from '@/shared/types/domain';
import { X, FileText, AlertTriangle } from 'lucide-react';

interface OccurrenceDetailsProps {
  occurrence: Occurrence;
  onClose: () => void;
  onAssume: (id: string) => void;
  onResolve: (id: string) => void;
}

const OccurrenceDetails: React.FC<OccurrenceDetailsProps> = ({
  occurrence,
  onClose,
  onAssume,
  onResolve,
}) => {
  const [confirmingBlock, setConfirmingBlock] = useState(false);

  const handleConfirmBlock = () => {
    onResolve(occurrence.id);
    setConfirmingBlock(false);
    onClose();
  };

  return (
    <Overlay onClick={onClose}>
      <ModalPanel onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <div>
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}
            >
              <Heading $size="md">Ocorrência #{occurrence.id}</Heading>
              <OriginTag $origin={occurrence.origin}>{occurrence.origin}</OriginTag>
            </div>
            <StatusBadge $status={occurrence.status}>{formatStatus(occurrence.status)}</StatusBadge>
          </div>
          <Button $variant="ghost" $size="sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </ModalHeader>

        <ModalBody>
          <section>
            <SectionLabel>Morador / Condomínio</SectionLabel>
            <InfoName>{occurrence.resident}</InfoName>
            <InfoSub>{occurrence.condominium}</InfoSub>
          </section>

          <section>
            <SectionLabel>Motivo e Detalhes</SectionLabel>
            <TextArea defaultValue={occurrence.reason} placeholder="Descreva aqui o motivo..." />
          </section>

          <section>
            <SectionLabel>Anexos ({occurrence.attachments.length})</SectionLabel>
            {occurrence.attachments.length === 0 ? (
              <EmptyAttachments>Nenhum anexo enviado.</EmptyAttachments>
            ) : (
              <AttachmentsGrid>
                {occurrence.attachments.map((at, i) => (
                  <AttachmentItem key={i}>
                    <FileText size={22} />
                    {at}
                  </AttachmentItem>
                ))}
              </AttachmentsGrid>
            )}
          </section>
        </ModalBody>

        <ModalFooter>
          {confirmingBlock ? (
            <>
              <ConfirmBanner>
                <AlertTriangle size={16} />
                Confirmar execução do bloqueio?
              </ConfirmBanner>
              <Button $variant="secondary" onClick={() => setConfirmingBlock(false)}>
                Cancelar
              </Button>
              <Button $variant="danger" onClick={handleConfirmBlock}>
                Confirmar
              </Button>
            </>
          ) : (
            <>
              <Button $variant="secondary" onClick={onClose}>
                Fechar
              </Button>

              {occurrence.type === 'BLOQUEIO_EXCLUSAO' && occurrence.status !== 'RESOLVED' && (
                <Button $variant="danger" onClick={() => setConfirmingBlock(true)}>
                  Executar Bloqueio
                </Button>
              )}

              {occurrence.status === 'OPEN' && (
                <Button $variant="secondary" onClick={() => onAssume(occurrence.id)}>
                  Assumir
                </Button>
              )}

              {(occurrence.status === 'OPEN' || occurrence.status === 'IN_PROGRESS') && (
                <Button $variant="primary" onClick={() => onResolve(occurrence.id)}>
                  Resolver
                </Button>
              )}
            </>
          )}
        </ModalFooter>
      </ModalPanel>
    </Overlay>
  );
};

export default OccurrenceDetails;
