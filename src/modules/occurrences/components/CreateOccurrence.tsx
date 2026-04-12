import React, { useState } from 'react'
import { Overlay, ModalPanel, ModalHeader, ModalBody, ModalFooter } from '@/uikit'
import { Heading, TextMuted, Button, Input, TextArea } from '@/uikit'
import {
  StepWrapper,
  OptionItem,
  TypeGrid,
  TypeOptionItem,
  InputRow,
  SuggestionHint,
} from '../style'
import { formatType } from '@/shared/utils/occurrences'
import { X, ChevronRight, ChevronLeft, Check } from 'lucide-react'

interface CreateOccurrenceProps {
  onClose: () => void
  onSave: (data: FormData) => void
}

interface FormData {
  condo: string
  apartment: string
  resident: string
  type: string
  reason: string
  description: string
}

const CONDOS = ['Residencial Aurora', 'Solar das Palmeiras', 'Edifício Horizonte']
const TYPES  = ['BARULHO', 'SEGURANÇA', 'MANUTENÇÃO', 'BLOQUEIO_EXCLUSAO', 'TAG_REQUEST', 'IMAGE_REQUEST']

const CreateOccurrence: React.FC<CreateOccurrenceProps> = ({ onClose, onSave }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    condo: '', apartment: '', resident: '', type: '', reason: '', description: ''
  })

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4))
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

  const handleFinish = () => {
    onSave(formData)
    onClose()
  }

  const isNextDisabled =
    (step === 1 && !formData.condo) ||
    (step === 2 && !formData.resident) ||
    (step === 3 && !formData.type)

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <StepWrapper>
            <Heading $size="sm">1. Selecione o Condomínio</Heading>
            {CONDOS.map(c => (
              <OptionItem
                key={c}
                $selected={formData.condo === c}
                onClick={() => { setFormData({ ...formData, condo: c }); nextStep() }}
              >
                {c}
              </OptionItem>
            ))}
          </StepWrapper>
        )

      case 2:
        return (
          <StepWrapper>
            <Heading $size="sm">2. Qual o Morador?</Heading>
            <TextMuted>Filtrando por: {formData.condo}</TextMuted>
            <InputRow>
              <Input
                placeholder="Apt."
                style={{ width: '80px' }}
                value={formData.apartment}
                onChange={(e) => setFormData({ ...formData, apartment: e.target.value })}
              />
              <Input
                placeholder="Nome do morador..."
                style={{ flex: 1 }}
                autoFocus
                value={formData.resident}
                onChange={(e) => setFormData({ ...formData, resident: e.target.value })}
              />
            </InputRow>
            <SuggestionHint>Sugestões: Fernanda Castelo (Apt 101), Rodrigo Menezes (Apt 502)</SuggestionHint>
          </StepWrapper>
        )

      case 3:
        return (
          <StepWrapper>
            <Heading $size="sm">3. Tipo da Ocorrência</Heading>
            <TypeGrid>
              {TYPES.map(t => (
                <TypeOptionItem
                  key={t}
                  $selected={formData.type === t}
                  onClick={() => { setFormData({ ...formData, type: t }); nextStep() }}
                >
                  {formatType(t)}
                </TypeOptionItem>
              ))}
            </TypeGrid>
          </StepWrapper>
        )

      case 4:
        return (
          <StepWrapper>
            <Heading $size="sm">4. Detalhes Finais</Heading>
            <Input
              placeholder="Motivo curto (ex: Morador reclamou do som)"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            />
            <TextArea
              placeholder="Descrição detalhada do que aconteceu..."
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </StepWrapper>
        )

      default:
        return null
    }
  }

  return (
    <Overlay onClick={onClose}>
      <ModalPanel $width="500px" onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <Heading $size="md">Nova Ocorrência</Heading>
          <Button $variant="ghost" $size="sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </ModalHeader>

        <ModalBody style={{ minHeight: '280px' }}>
          {renderStep()}
        </ModalBody>

        <ModalFooter>
          {step > 1 && (
            <Button $variant="secondary" onClick={prevStep}>
              <ChevronLeft size={18} /> Voltar
            </Button>
          )}

          {step < 4 ? (
            <Button disabled={isNextDisabled} onClick={nextStep}>
              Próximo <ChevronRight size={18} />
            </Button>
          ) : (
            <Button $variant="success" onClick={handleFinish}>
              <Check size={18} /> Finalizar Registro
            </Button>
          )}
        </ModalFooter>
      </ModalPanel>
    </Overlay>
  )
}

export default CreateOccurrence
