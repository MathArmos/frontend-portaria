import React from 'react'
import { 
  ModalOverlay, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter,
  OriginTag,
  StatusBadge
} from '../style'
import { Heading, TextMuted, Button, TextArea } from '@/uikit'
import { Occurrence } from '../hooks/useOccurrences'
import { X } from 'lucide-react'

interface OccurrenceDetailsProps {
  occurrence: Occurrence
  onClose: () => void
  onAssume: (id: string) => void
  onResolve: (id: string) => void
}

const OccurrenceDetails: React.FC<OccurrenceDetailsProps> = ({ 
  occurrence, 
  onClose, 
  onAssume, 
  onResolve 
}) => {
  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <Heading $size="md">Ocorrência #{occurrence.id}</Heading>
              <OriginTag $origin={occurrence.origin}>{occurrence.origin}</OriginTag>
            </div>
            <StatusBadge $status={occurrence.status}>{occurrence.status}</StatusBadge>
          </div>
          <Button $variant="ghost" $size="sm" onClick={onClose} style={{ padding: '8px' }}>
            <X size={20} />
          </Button>
        </ModalHeader>

        <ModalBody>
          <section>
            <TextMuted style={{ marginBottom: '4px', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 600 }}>
              Morador / Condomínio
            </TextMuted>
            <div style={{ fontWeight: 500, fontSize: '1.1rem' }}>{occurrence.resident}</div>
            <div style={{ opacity: 0.7 }}>{occurrence.condominium}</div>
          </section>

          <section>
            <TextMuted style={{ marginBottom: '8px', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 600 }}>
              Motivo e Detalhes
            </TextMuted>
            <TextArea 
              defaultValue={occurrence.reason} 
              placeholder="Descreva aqui o motivo..."
            />
          </section>

          <section>
            <TextMuted style={{ marginBottom: '8px', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 600 }}>
              Anexos ({occurrence.attachments.length})
            </TextMuted>
            {occurrence.attachments.length === 0 ? (
              <div style={{ padding: '24px', border: '1px dashed rgba(255, 255, 255, 0.2)', borderRadius: '16px', textAlign: 'center', opacity: 0.5, background: 'rgba(255,255,255,0.05)' }}>
                Nenhum anexo enviado.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '12px' }}>
                {occurrence.attachments.map((at, i) => (
                  <div key={i} style={{ 
                    aspectRatio: '1', 
                    background: 'rgba(255,255,255,0.1)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px', 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontSize: '0.7rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}>
                    <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>📄</div>
                    {at}
                  </div>
                ))}
              </div>
            )}
          </section>
        </ModalBody>

        <ModalFooter>
          <Button $variant="secondary" onClick={onClose}>Fechar</Button>
          
          {occurrence.type === 'BLOQUEIO_EXCLUSAO' && occurrence.status !== 'RESOLVED' && (
            <Button 
              $variant="danger" 
              onClick={() => {
                if (window.confirm('Deseja realmente executar o bloqueio? (Concluído?)')) {
                  alert('Bloqueio executado com sucesso!');
                  onResolve(occurrence.id);
                }
              }}
            >
              Executar Bloqueio
            </Button>
          )}

          {occurrence.status === 'OPEN' && (
            <Button onClick={() => onAssume(occurrence.id)}>Assumir Ocorrência</Button>
          )}

          {(occurrence.status === 'OPEN' || occurrence.status === 'IN_PROGRESS') && (
            <Button $variant="primary" onClick={() => onResolve(occurrence.id)}>
              Resolver
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </ModalOverlay>
  )
}

export default OccurrenceDetails
