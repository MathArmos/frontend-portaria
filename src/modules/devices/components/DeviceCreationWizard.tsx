import React, { useState, useMemo } from 'react';
import { X, ArrowRight, ArrowLeft, Check, Laptop, Tag, Smartphone } from 'lucide-react';
import { useCreateDevice } from '../../../shared/hooks/useDevices';
import { useCondominiums } from '../../../shared/hooks/useCondominiums';
import { useApartmentsByCondominium } from '../../../shared/hooks/useApartments';
import { useResidentsByCondominium } from '../../../shared/hooks/useResidents';
import { DeviceType, CreateDevicePayload } from '../../../shared/types/domain';
import {
  DrawerOverlay,
  DrawerPanel,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerBloom,
  Heading,
  TextMuted,
  Button,
  Input,
  Select,
} from '@/uikit';
import {
  StepContainer,
  WizardCloseBtn,
  FormLabel,
  TypeGrid,
  TypeCard,
  SuccessScreen,
  SuccessIconCircle,
} from '../style';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function DeviceCreationWizard({ isOpen, onClose }: Props) {
  const createDevice = useCreateDevice();
  const [step, setStep] = useState(1); // 1: Identify, 2: Allocate, 3: Success

  const [form, setForm] = useState<{
    serial: string;
    type: DeviceType;
    condominiumId: string;
    apartmentId: string;
    residentId: string;
    slaDays: number;
    beneficiaryName: string;
    vehicleModel: string;
    vehicleBrand: string;
    vehiclePlate: string;
    vehicleColor: string;
  }>({
    serial: '',
    type: 'TAG',
    condominiumId: '',
    apartmentId: '',
    residentId: '',
    slaDays: 7,
    beneficiaryName: '',
    vehicleModel: '',
    vehicleBrand: '',
    vehiclePlate: '',
    vehicleColor: '',
  });

  // Cascading data hooks
  const { data: condominiums, isLoading: loadingCondos } = useCondominiums();
  const { data: apartments, isLoading: loadingApts } = useApartmentsByCondominium(
    form.condominiumId || null,
  );
  const { data: residents, isLoading: loadingResidents } = useResidentsByCondominium(
    form.condominiumId || null,
  );

  // Filter residents by selected apartment
  const filteredResidents = useMemo(() => {
    if (!residents || !form.apartmentId) return [];
    return residents.filter((r) => r.apartmentId === form.apartmentId);
  }, [residents, form.apartmentId]);

  const isVehicle = form.type === 'TAG_VEHICLE' || form.type === 'GATE_CONTROL';

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setForm({
        serial: '',
        type: 'TAG',
        condominiumId: '',
        apartmentId: '',
        residentId: '',
        slaDays: 7,
        beneficiaryName: '',
        vehicleModel: '',
        vehicleBrand: '',
        vehiclePlate: '',
        vehicleColor: '',
      });
    }, 500);
  };

  const handleCondominiumChange = (condominiumId: string) => {
    setForm((prev) => ({ ...prev, condominiumId, apartmentId: '', residentId: '' }));
  };

  const handleApartmentChange = (apartmentId: string) => {
    setForm((prev) => ({ ...prev, apartmentId, residentId: '' }));
  };

  const canAdvanceStep1 =
    form.serial.trim() !== '' &&
    form.beneficiaryName.trim() !== '' &&
    (!isVehicle ||
      (form.vehicleModel.trim() !== '' &&
        form.vehicleBrand.trim() !== '' &&
        form.vehiclePlate.trim() !== '' &&
        form.vehicleColor.trim() !== ''));

  const canSubmitStep2 =
    form.condominiumId && form.apartmentId && form.residentId && form.slaDays > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!canAdvanceStep1) return;
      setStep(2);
      return;
    }

    if (!canSubmitStep2) return;

    const payload: CreateDevicePayload = {
      condominiumId: form.condominiumId,
      apartmentId: form.apartmentId,
      residentId: form.residentId,
      serial: form.serial,
      type: form.type,
      deliverySLADays: form.slaDays,
      beneficiaryName: form.beneficiaryName.trim(),
      ...(isVehicle && {
        vehicleModel: form.vehicleModel.trim(),
        vehicleBrand: form.vehicleBrand.trim(),
        vehiclePlate: form.vehiclePlate.trim().toUpperCase(),
        vehicleColor: form.vehicleColor.trim(),
      }),
    };

    createDevice.mutate(payload, {
      onSuccess: () => {
        setStep(3);
      },
    });
  };

  if (!isOpen) return null;

  return (
    <DrawerOverlay onClick={resetAndClose}>
      <DrawerPanel onClick={(e) => e.stopPropagation()}>
        <DrawerHeader>
          <WizardCloseBtn onClick={resetAndClose}>
            <X size={18} strokeWidth={2} />
          </WizardCloseBtn>
          <TextMuted
            style={{
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              fontWeight: 800,
              color: 'var(--color-primary)',
            }}
          >
            Etapa {step < 3 ? step : 'Final'}
          </TextMuted>
          <Heading style={{ fontSize: '2.25rem', fontWeight: 700 }}>
            {step === 1
              ? 'Identificar Gateway'
              : step === 2
                ? 'Alocação & SLA'
                : 'Cadastro Realizado'}
          </Heading>
        </DrawerHeader>

        <DrawerBody>
          {step === 1 && (
            <StepContainer $active={step === 1}>
              <div>
                <FormLabel>Número de Série</FormLabel>
                <Input
                  required
                  autoFocus
                  value={form.serial}
                  onChange={(e) => setForm({ ...form, serial: e.target.value })}
                  placeholder="Ex: TAG-00129-PX"
                  $size="lg"
                />
              </div>

              <div>
                <FormLabel>Tipo de Dispositivo</FormLabel>
                <TypeGrid>
                  <TypeCard
                    $selected={form.type === 'TAG'}
                    onClick={() => setForm({ ...form, type: 'TAG' })}
                  >
                    <Tag size={24} strokeWidth={1.5} />
                    <span>TAG Pedestre</span>
                  </TypeCard>
                  <TypeCard
                    $selected={form.type === 'TAG_VEHICLE'}
                    onClick={() => setForm({ ...form, type: 'TAG_VEHICLE' })}
                  >
                    <Smartphone size={24} strokeWidth={1.5} />
                    <span>TAG Veicular</span>
                  </TypeCard>
                  <TypeCard
                    $selected={form.type === 'GATE_CONTROL'}
                    onClick={() => setForm({ ...form, type: 'GATE_CONTROL' })}
                  >
                    <Laptop size={24} strokeWidth={1.5} />
                    <span>Controle Remoto</span>
                  </TypeCard>
                </TypeGrid>
              </div>

              <div>
                <FormLabel>Nome do Beneficiário</FormLabel>
                <Input
                  required
                  value={form.beneficiaryName}
                  onChange={(e) => setForm({ ...form, beneficiaryName: e.target.value })}
                  placeholder="Quem vai usar o dispositivo"
                />
              </div>

              {isVehicle && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <FormLabel>Marca</FormLabel>
                      <Input
                        required
                        value={form.vehicleBrand}
                        onChange={(e) => setForm({ ...form, vehicleBrand: e.target.value })}
                        placeholder="Ex: Honda"
                      />
                    </div>
                    <div>
                      <FormLabel>Modelo</FormLabel>
                      <Input
                        required
                        value={form.vehicleModel}
                        onChange={(e) => setForm({ ...form, vehicleModel: e.target.value })}
                        placeholder="Ex: Civic"
                      />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <FormLabel>Placa</FormLabel>
                      <Input
                        required
                        value={form.vehiclePlate}
                        onChange={(e) =>
                          setForm({ ...form, vehiclePlate: e.target.value.toUpperCase() })
                        }
                        placeholder="Ex: ABC1D234"
                        maxLength={8}
                      />
                    </div>
                    <div>
                      <FormLabel>Cor</FormLabel>
                      <Input
                        required
                        value={form.vehicleColor}
                        onChange={(e) => setForm({ ...form, vehicleColor: e.target.value })}
                        placeholder="Ex: Branco"
                      />
                    </div>
                  </div>
                </>
              )}
            </StepContainer>
          )}

          {step === 2 && (
            <StepContainer $active={step === 2}>
              <div>
                <FormLabel>Condomínio</FormLabel>
                <Select
                  required
                  value={form.condominiumId}
                  onChange={(e) => handleCondominiumChange(e.target.value)}
                  disabled={loadingCondos}
                >
                  <option value="">
                    {loadingCondos ? 'Carregando...' : 'Selecione o condomínio'}
                  </option>
                  {condominiums
                    ?.filter((c) => c.active)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </Select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <FormLabel>Apartamento</FormLabel>
                  <Select
                    required
                    value={form.apartmentId}
                    onChange={(e) => handleApartmentChange(e.target.value)}
                    disabled={!form.condominiumId || loadingApts}
                  >
                    <option value="">
                      {!form.condominiumId
                        ? 'Selecione o condomínio primeiro'
                        : loadingApts
                          ? 'Carregando...'
                          : 'Selecione o apartamento'}
                    </option>
                    {apartments
                      ?.filter((a) => a.active)
                      .map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.block ? `${a.identifier} (Bloco ${a.block})` : a.identifier}
                        </option>
                      ))}
                  </Select>
                </div>
                <div>
                  <FormLabel>Morador Responsável</FormLabel>
                  <Select
                    required
                    value={form.residentId}
                    onChange={(e) => setForm({ ...form, residentId: e.target.value })}
                    disabled={!form.apartmentId || loadingResidents}
                  >
                    <option value="">
                      {!form.apartmentId
                        ? 'Selecione o apartamento primeiro'
                        : loadingResidents
                          ? 'Carregando...'
                          : filteredResidents.length === 0
                            ? 'Nenhum morador neste apartamento'
                            : 'Selecione o morador'}
                    </option>
                    {filteredResidents.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div>
                <FormLabel>SLA de Entrega (Dias)</FormLabel>
                <Input
                  type="number"
                  min={1}
                  required
                  value={form.slaDays}
                  onChange={(e) => setForm({ ...form, slaDays: parseInt(e.target.value) || 0 })}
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
                <TextMuted>
                  O dispositivo <strong>{form.serial}</strong> foi cadastrado com sucesso no
                  sistema.
                </TextMuted>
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
            <Button
              $variant="primary"
              onClick={handleSubmit}
              disabled={
                createDevice.isPending ||
                (step === 1 && !canAdvanceStep1) ||
                (step === 2 && !canSubmitStep2)
              }
            >
              {step === 1
                ? 'Continuar'
                : createDevice.isPending
                  ? 'Cadastrando...'
                  : 'Confirmar Cadastro'}
              <ArrowRight size={16} style={{ marginLeft: 8 }} />
            </Button>
          </DrawerFooter>
        )}

        <DrawerBloom />
      </DrawerPanel>
    </DrawerOverlay>
  );
}
