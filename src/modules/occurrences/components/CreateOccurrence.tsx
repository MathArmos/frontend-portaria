import React, { useState } from 'react'
import { 
  ModalOverlay, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter,
  InnerCore
} from '../style'
import { Heading, TextMuted, Button, Input, TextArea } from '@/uikit'
import { X, ChevronRight, ChevronLeft, Check } from 'lucide-react'

interface CreateOccurrenceProps {
  onClose: () => void
  onSave: (data: any) => void
}

const CreateOccurrence: React.FC<CreateOccurrenceProps> = ({ onClose, onSave }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    condo: '',
    resident: '',
    type: '',
    reason: ''
  })

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4))
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

  const handleFinish = () => {
    onSave(formData)
    onClose()
  }

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Heading $size="sm">1. Selecione o Condomínio</Heading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['Residencial Aurora', 'Solar das Palmeiras', 'Edifício Horizonte'].map(c => (
                <div 
                  key={c}
                  onClick={() => { setFormData({...formData, condo: c}); nextStep(); }}
                  style={{ 
                    padding: '16px', 
                    background: formData.condo === c ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255,255,255,0.05)', 
                    border: `1px solid ${formData.condo === c ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)'}`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        )
      case 2:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Heading $size="sm">2. Qual o Morador?</Heading>
            <TextMuted>Filtrando por: {formData.condo}</TextMuted>
            <Input 
              placeholder="Digite o nome ou apartamento..." 
              autoFocus
              value={formData.resident}
              onChange={(e) => setFormData({...formData, resident: e.target.value})}
            />
            <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>
              Sugestões: João Silva (Apt 101), Maria Oliveira (Apt 502)
            </div>
          </div>
        )
      case 3:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Heading $size="sm">3. Tipo da Ocorrência</Heading>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {['BARULHO', 'SEGURANÇA', 'MANUTENÇÃO', 'BLOQUEIO_EXCLUSAO'].map(t => (
                <div 
                  key={t}
                  onClick={() => { setFormData({...formData, type: t}); nextStep(); }}
                  style={{ 
                    padding: '20px', 
                    background: formData.type === t ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255,255,255,0.05)', 
                    border: `1px solid ${formData.type === t ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)'}`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontWeight: 600,
                    fontSize: '0.8rem'
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        )
      case 4:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Heading $size="sm">4. Detalhes Finais</Heading>
            <TextArea 
              placeholder="Descreva o que aconteceu..." 
              rows={5}
              value={formData.reason}
              onChange={(e) => setFormData({...formData, reason: e.target.value})}
            />
          </div>
        )
      default: return null
    }
  }

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
        <ModalHeader>
          <Heading $size="md">Nova Ocorrência</Heading>
          <Button $variant="ghost" $size="sm" onClick={onClose} style={{ padding: '8px' }}>
            <X size={20} />
          </Button>
        </ModalHeader>

        <ModalBody style={{ minHeight: '300px' }}>
          {renderStep()}
        </ModalBody>

        <ModalFooter>
          {step > 1 && (
            <Button $variant="secondary" onClick={prevStep}>
              <ChevronLeft size={18} /> Voltar
            </Button>
          )}
          
          {step < 4 ? (
            <Button 
              disabled={!formData.condo || (step === 2 && !formData.resident) || (step === 3 && !formData.type)}
              onClick={nextStep}
            >
              Próximo <ChevronRight size={18} />
            </Button>
          ) : (
            <Button onClick={handleFinish} style={{ background: 'var(--color-success)' }}>
              <Check size={18} /> Finalizar Registro
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </ModalOverlay>
  )
}

export default CreateOccurrence
