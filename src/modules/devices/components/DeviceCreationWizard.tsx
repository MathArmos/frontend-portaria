import React, { useState } from 'react'
import { X, ArrowRight, ArrowLeft, Check, Laptop, Tag, Smartphone } from 'lucide-react'
import { useCreateDevice } from '../../../shared/hooks/useDevices'
import { 
  DrawerOverlay, 
  DrawerPanel, 
  DrawerHeader, 
  DrawerBody, 
  DrawerFooter, 
  DrawerBloom 
} from '@/uikit/overlays'
import { Heading, TextMuted } from '@/uikit/typography'
import { Button } from '@/uikit/buttons'
import { Input, InputWrapper } from '@/uikit/inputs'
import { 
  StepContainer, 
  WizardCloseBtn, 
  FormLabel, 
  TypeGrid, 
  TypeCard, 
  SuccessScreen, 
  SuccessIconCircle 
} from '../style'

const playfair = "'Playfair Display', serif"

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function DeviceCreationWizard({ isOpen, onClose }: Props) {
  const createDevice = useCreateDevice()
  const [step, setStep] = useState(1) // 1: Identify, 2: Allocate, 3: Success
  const [form, setForm] = useState({
    serial: '',
    type: 'TAG', // 'TAG' | 'TAG_VEHICLE' | 'GATE_CONTROL'
    residentName: '',
    apartment: '',
    condominium: '',
    slaDays: 7
  })

  const resetAndClose = () => {
    onClose()
    setTimeout(() => {
      setStep(1)
      setForm({ serial: '', type: 'TAG', residentName: '', apartment: '', condominium: '', slaDays: 7 })
    }, 500)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
      return
    }

    createDevice.mutate({
      ...form,
      type: form.type as any
    }, {
      onSuccess: () => {
        setStep(3)
      }
    })
  }

  if (!isOpen) return null

  return (
    <DrawerOverlay onClick={resetAndClose}>
      <DrawerPanel onClick={e => e.stopPropagation()}>
        <DrawerHeader>
          <WizardCloseBtn onClick={resetAndClose}>
            <X size={18} strokeWidth={2} />
          </WizardCloseBtn>
          <TextMuted style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 800, color: 'var(--color-primary)' }}>
            Etapa {step < 3 ? step : 'Final'}
          </TextMuted>
          <Heading style={{ fontFamily: playfair, fontSize: '2.25rem', fontWeight: 700 }}>
            {step === 1 ? 'Identificar Gateway' : step === 2 ? 'Alocação & SLA' : 'Cadastro Realizado'}
          </Heading>
        </DrawerHeader>

        <DrawerBody>
          {step === 1 && (
            <StepContainer $active={step === 1}>
              <div>
                <FormLabel>Número de Série</FormLabel>
                <InputWrapper>
                  <Input 
                    required 
                    autoFocus
                    value={form.serial} 
                    onChange={e => setForm({...form, serial: e.target.value})} 
                    placeholder="Ex: TAG-00129-PX" 
                    $size="lg"
                  />
                </InputWrapper>
              </div>

              <div>
                <FormLabel>Tipo de Dispositivo</FormLabel>
                <TypeGrid>
                  <TypeCard $selected={form.type === 'TAG'} onClick={() => setForm({...form, type: 'TAG'})}>
                    <Tag size={24} strokeWidth={1.5} />
                    <span>TAG Pedestre</span>
                  </TypeCard>
                  <TypeCard $selected={form.type === 'TAG_VEHICLE'} onClick={() => setForm({...form, type: 'TAG_VEHICLE'})}>
                    <Smartphone size={24} strokeWidth={1.5} />
                    <span>TAG Veicular</span>
                  </TypeCard>
                  <TypeCard $selected={form.type === 'GATE_CONTROL'} onClick={() => setForm({...form, type: 'GATE_CONTROL'})}>
                    <Laptop size={24} strokeWidth={1.5} />
                    <span>Gateway</span>
                  </TypeCard>
                </TypeGrid>
              </div>
            </StepContainer>
          )}

          {step === 2 && (
            <StepContainer $active={step === 2}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <FormLabel>Condomínio</FormLabel>
                  <Input 
                    required 
                    value={form.condominium} 
                    onChange={e => setForm({...form, condominium: e.target.value})} 
                    placeholder="Residencial..." 
                  />
                </div>
                <div>
                  <FormLabel>Apartamento</FormLabel>
                  <Input 
                    value={form.apartment} 
                    onChange={e => setForm({...form, apartment: e.target.value})} 
                    placeholder="101A" 
                  />
                </div>
              </div>

              <div>
                <FormLabel>Morador Responsável</FormLabel>
                <Input 
                  value={form.residentName} 
                  onChange={e => setForm({...form, residentName: e.target.value})} 
                  placeholder="Nome completo" 
                />
              </div>

              <div>
                <FormLabel>SLA de Entrega (Dias)</FormLabel>
                <Input 
                  type="number" 
                  min={1}
                  required 
                  value={form.slaDays} 
                  onChange={e => setForm({...form, slaDays: parseInt(e.target.value) || 0})} 
                />
              </div>
            </StepContainer>
          )}

          {step === 3 && (
            <SuccessScreen>
              <SuccessIconCircle>
                <Check size={40} />
              </SuccessIconCircle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Heading $size="sm">Tudo Pronto!</Heading>
                <TextMuted>O dispositivo <strong>{form.serial}</strong> foi cadastrado com sucesso no sistema.</TextMuted>
              </div>
              <Button style={{ marginTop: '20px' }} onClick={resetAndClose}>
                Voltar para a Lista
              </Button>
            </SuccessScreen>
          )}
        </DrawerBody>

        {step < 3 && (
          <DrawerFooter>
            {step === 2 && (
              <Button $variant="ghost" onClick={() => setStep(1)} style={{ marginRight: 'auto' }}>
                <ArrowLeft size={16} style={{ marginRight: 8 }} /> Voltar
              </Button>
            )}
            <Button $variant="primary" onClick={handleSubmit} disabled={createDevice.isPending}>
              {step === 1 ? 'Continuar' : 'Confirmar Cadastro'} 
              <ArrowRight size={16} style={{ marginLeft: 8 }} />
            </Button>
          </DrawerFooter>
        )}

        <DrawerBloom />
      </DrawerPanel>
    </DrawerOverlay>
  )
}
