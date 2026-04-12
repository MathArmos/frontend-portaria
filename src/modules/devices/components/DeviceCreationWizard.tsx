import React, { useState } from 'react'
import styled from 'styled-components'
import { X, ArrowRight, Check } from 'lucide-react'
import { useCreateDevice } from '../../../shared/hooks/useDevices'

const playfair = "'Playfair Display', serif"

const Overlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(253, 251, 247, 0.6);
  backdrop-filter: blur(24px);
  z-index: 100;
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  pointer-events: ${({ $isOpen }) => ($isOpen ? 'all' : 'none')};
  transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  align-items: center;
  justify-content: center;
`

const ModalShell = styled.div<{ $isOpen: boolean }>`
  width: 600px;
  background: #ffffff;
  transform: ${({ $isOpen }) => ($isOpen ? 'translateY(0)' : 'translateY(40px)')};
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.1);
  border: 1px solid #1a1a1a;
  overflow: hidden;
`

const ModalCore = styled.div`
  background: #ffffff;
  padding: 4rem 3.5rem;
  position: relative;

  /* Noise overlay */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 50;
    opacity: 0.02;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  }
`

const CloseBtn = styled.button`
  position: absolute;
  top: 4rem;
  right: 3.5rem;
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.1);
  width: 40px;
  height: 40px;
  border-radius: 999px;
  color: #1a1a1a;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 100;

  &:hover {
    border-color: #1a1a1a;
    transform: rotate(90deg);
  }
`

const Title = styled.h2`
  font-family: ${playfair};
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #1a1a1a;
  margin-bottom: 2rem;
  line-height: 1;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 2rem;

  label {
    font-size: 0.65rem;
    color: #1a1a1a;
    opacity: 0.5;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    font-weight: 800;
  }
`

const Input = styled.input`
  background: transparent;
  border: none;
  border-bottom: 1.5px solid rgba(0, 0, 0, 0.1);
  color: #1a1a1a;
  padding: 0.75rem 0;
  font-size: 1.1rem;
  font-family: inherit;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:focus {
    outline: none;
    border-bottom-color: #1a1a1a;
  }

  &::placeholder {
    color: rgba(0, 0, 0, 0.2);
    font-weight: 400;
  }
`

const Select = styled.select`
  background: transparent;
  border: none;
  border-bottom: 1.5px solid rgba(0, 0, 0, 0.1);
  color: #1a1a1a;
  padding: 0.75rem 0;
  font-size: 1.1rem;
  font-family: inherit;
  font-weight: 600;
  appearance: none;
  cursor: pointer;

  &:focus {
    outline: none;
    border-bottom-color: #1a1a1a;
  }

  option {
    background: #ffffff;
    color: #1a1a1a;
  }
`

const SubmitWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 3rem;
`

const MagneticSubmitBtn = styled.button<{ disabled?: boolean }>`
  display: flex;
  align-items: center;
  gap: 16px;
  background: #1a1a1a;
  color: #fff;
  padding: 12px 12px 12px 32px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: none;
  cursor: pointer;
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
  pointer-events: ${({ disabled }) => (disabled ? 'none' : 'auto')};
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: scale(0.98);
    background: #333;
  }

  .icon-box {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 999px;
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &:hover .icon-box {
    transform: translateX(4px);
  }
`

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function DeviceCreationWizard({ isOpen, onClose }: Props) {
  const createDevice = useCreateDevice()
  const [form, setForm] = useState({
    serial: '',
    type: 'TAG',
    residentName: '',
    apartment: '',
    condominium: '',
    slaDays: 7
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createDevice.mutate({
      ...form,
      type: form.type as any
    }, {
      onSuccess: () => {
        onClose()
        setForm({ serial: '', type: 'TAG', residentName: '', apartment: '', condominium: '', slaDays: 7 })
      }
    })
  }

  return (
    <Overlay $isOpen={isOpen}>
      <ModalShell $isOpen={isOpen}>
        <ModalCore>
          <CloseBtn onClick={onClose}>
            <X strokeWidth={1} size={18} />
          </CloseBtn>

          <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 800, opacity: 0.4, marginBottom: '1rem' }}>Operação</div>
          <Title>Novo Dispositivo</Title>

          <form onSubmit={handleSubmit}>
            <FormGroup>
              <label>Número de Série</label>
              <Input required value={form.serial} onChange={e => setForm({...form, serial: e.target.value})} placeholder="ex. TAG-00129" />
            </FormGroup>

            <FormGroup>
              <label>Tipo de Dispositivo</label>
              <Select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                <option value="TAG">TAG (Pedestre)</option>
                <option value="TAG_VEHICLE">TAG (Veicular)</option>
                <option value="GATE_CONTROL">Controle de Portão</option>
              </Select>
            </FormGroup>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <FormGroup>
                <label>Condomínio</label>
                <Input required value={form.condominium} onChange={e => setForm({...form, condominium: e.target.value})} placeholder="Villa Rica" />
              </FormGroup>

              <FormGroup>
                <label>Apartamento</label>
                <Input value={form.apartment} onChange={e => setForm({...form, apartment: e.target.value})} placeholder="101A" />
              </FormGroup>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
              <FormGroup>
                <label>Nome do Morador</label>
                <Input value={form.residentName} onChange={e => setForm({...form, residentName: e.target.value})} placeholder="João Silva" />
              </FormGroup>
              <FormGroup>
                <label>Dias de SLA</label>
                <Input 
                  type="number" 
                  min={1}
                  required 
                  value={form.slaDays} 
                  onChange={e => setForm({...form, slaDays: parseInt(e.target.value) || 0})} 
                />
              </FormGroup>
            </div>

            <SubmitWrapper>
              <MagneticSubmitBtn type="submit" disabled={createDevice.isPending}>
                {createDevice.isPending ? 'Processando' : 'Confirmar Cadastro'}
                <div className="icon-box">
                  {createDevice.isPending ? <Check strokeWidth={1} size={18} /> : <ArrowRight strokeWidth={1} size={18} />}
                </div>
              </MagneticSubmitBtn>
            </SubmitWrapper>
          </form>
        </ModalCore>
      </ModalShell>
    </Overlay>
  )
}
