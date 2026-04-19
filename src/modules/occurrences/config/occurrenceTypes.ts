// Taxonomy, field schemas and bento layout for the 11 occurrence types
// defined in .specs/features/occurrences/refactor-occurrences.md.

export type OccurrenceTypeId =
  | 'solic-controle'
  | 'solic-tag'
  | 'prob-controle'
  | 'prob-tag'
  | 'solic-sindico'
  | 'admin-interno'
  | 'admin-externo'
  | 'imagens'
  | 'chamado-tecnico'
  | 'barulho'
  | 'bloqueio-exclusao'

export type Tone = 'primary' | 'danger' | 'warning' | 'muted'

export interface OccurrenceTypeMeta {
  id: OccurrenceTypeId
  label: string
  cat: string
}

export type FieldKind =
  | 'text'
  | 'apt'
  | 'textarea'
  | 'radio'
  | 'multi-check'
  | 'atendente'
  | 'veiculo'
  | 'datetime'

export interface FieldSpec {
  id: string
  label: string
  kind: FieldKind
  required?: boolean
  hint?: string
  options?: string[]
  rows?: number
}

export interface BentoSlot {
  col: string
  row: string
  tone: Tone
}

export const OCCURRENCE_TYPES: OccurrenceTypeMeta[] = [
  { id: 'solic-controle',    label: 'Solicitação de controle',       cat: 'Tags & Controles' },
  { id: 'solic-tag',         label: 'Tag pedestre',                   cat: 'Tags & Controles' },
  { id: 'prob-controle',     label: 'Problemas com controles',        cat: 'Tags & Controles' },
  { id: 'prob-tag',          label: 'Problemas com tags veiculares',  cat: 'Tags & Controles' },
  { id: 'solic-sindico',     label: 'Solicitação do síndico',         cat: 'Administrativo' },
  { id: 'admin-interno',     label: 'Administrativo interno',         cat: 'Administrativo' },
  { id: 'admin-externo',     label: 'Administrativo externo',         cat: 'Administrativo' },
  { id: 'imagens',           label: 'Imagens & gravações',            cat: 'Solicitações' },
  { id: 'chamado-tecnico',   label: 'Chamado técnico',                cat: 'Técnico' },
  { id: 'barulho',           label: 'Reclamação de barulho',          cat: 'Convivência' },
  { id: 'bloqueio-exclusao', label: 'Bloqueio e exclusão de morador', cat: 'Segurança' },
]

export const FIELD_SCHEMAS: Record<OccurrenceTypeId, FieldSpec[]> = {
  'solic-controle': [
    { id: 'apt',         label: 'Apartamento',              kind: 'apt',   required: true },
    { id: 'solicitante', label: 'Quem solicitou',           kind: 'text',  required: true, hint: 'Morador que iniciou a conversa no WhatsApp' },
    { id: 'ja-possui',   label: 'Já possui controle/tag?',  kind: 'radio', options: ['Não possui', 'Sim — bloquear anterior', 'Sim — manter'] },
    { id: 'usuario',     label: 'Para quem é o controle',   kind: 'text',  hint: 'Nome do morador que vai usar' },
    { id: 'veiculo',     label: 'Veículo',                  kind: 'veiculo' },
    { id: 'atendente',   label: 'Atendente',                kind: 'atendente' },
  ],
  'solic-tag': [
    { id: 'apt',         label: 'Apartamento',             kind: 'apt',   required: true },
    { id: 'solicitante', label: 'Quem solicitou a tag',    kind: 'text',  required: true },
    { id: 'ja-possui',   label: 'Já possui tag pedestre?', kind: 'radio', options: ['Não', 'Sim — bloquear', 'Sim — manter'] },
    { id: 'usuario',     label: 'Para quem é a tag',       kind: 'text' },
    { id: 'atendente',   label: 'Atendente',               kind: 'atendente' },
  ],
  'prob-controle': [
    { id: 'apt',       label: 'Apartamento',                       kind: 'apt',      required: true },
    { id: 'morador',   label: 'Nome do morador',                   kind: 'text',     required: true },
    { id: 'problema',  label: 'Qual o problema',                   kind: 'textarea', required: true },
    { id: 'luz',       label: 'Controle acende a luz ao acionar?', kind: 'radio',    options: ['Sim', 'Não', 'Às vezes'] },
    { id: 'bateria',   label: 'Bateria trocada recentemente?',     kind: 'radio',    options: ['Sim', 'Não', 'Não sei'] },
    { id: 'video',     label: 'Morador encaminhou vídeo?',         kind: 'radio',    options: ['Sim', 'Não'] },
    { id: 'obs',       label: 'Observações',                       kind: 'textarea' },
    { id: 'atendente', label: 'Atendente',                         kind: 'atendente' },
  ],
  'prob-tag': [
    { id: 'apt',         label: 'Apartamento',                      kind: 'apt',      required: true },
    { id: 'morador',     label: 'Nome do morador',                  kind: 'text',     required: true },
    { id: 'problema',    label: 'Qual o problema',                  kind: 'textarea', required: true },
    { id: 'foto-serial', label: 'Foto da tag com serial nítido?',   kind: 'radio',    options: ['Sim — recebida', 'Solicitada — aguardando', 'Não possível'] },
    { id: 'obs',         label: 'Observações',                      kind: 'textarea' },
    { id: 'atendente',   label: 'Atendente',                        kind: 'atendente' },
  ],
  'solic-sindico': [
    { id: 'descricao', label: 'Descreva detalhadamente a solicitação', kind: 'textarea', required: true, rows: 6 },
    { id: 'atendente', label: 'Atendente',                              kind: 'atendente' },
  ],
  'admin-interno': [
    { id: 'descricao', label: 'Descreva detalhadamente a situação', kind: 'textarea', required: true, rows: 6 },
    { id: 'atendente', label: 'Atendente',                          kind: 'atendente' },
  ],
  'admin-externo': [
    { id: 'descricao', label: 'Descreva detalhadamente a situação', kind: 'textarea', required: true, rows: 6 },
    { id: 'atendente', label: 'Atendente',                          kind: 'atendente' },
  ],
  imagens: [
    { id: 'apt',       label: 'Apartamento',                         kind: 'apt',      required: true },
    { id: 'morador',   label: 'Nome do morador',                     kind: 'text',     required: true },
    { id: 'local',     label: 'Local',                               kind: 'text',     required: true, hint: 'Hall, garagem, portão social, etc.' },
    { id: 'horario',   label: 'Horário',                             kind: 'datetime', required: true },
    { id: 'descricao', label: 'Descreva detalhadamente a informação', kind: 'textarea', required: true },
    { id: 'obs',       label: 'Observações',                         kind: 'textarea' },
    { id: 'atendente', label: 'Atendente',                           kind: 'atendente' },
  ],
  'chamado-tecnico': [
    { id: 'condominio', label: 'Condomínio',                          kind: 'text',        required: true },
    { id: 'grupo',      label: 'Foi informado no grupo técnico?',     kind: 'radio',       options: ['Sim', 'Não', 'Em andamento'] },
    { id: 'tipo',       label: 'Equipamento afetado',                 kind: 'multi-check', options: ['Câmera', 'Porta', 'Portão', 'Cerca elétrica', 'Interfone', 'Facial'] },
    { id: 'descricao',  label: 'Descreva detalhadamente o problema',  kind: 'textarea',    required: true, rows: 5 },
    { id: 'atendente',  label: 'Atendente',                           kind: 'atendente' },
  ],
  barulho: [
    { id: 'apt',        label: 'Apartamento',              kind: 'apt',   required: true },
    { id: 'notificado', label: 'Morador foi notificado?',  kind: 'radio', options: ['Sim', 'Não', 'Tentativa sem sucesso'] },
    { id: 'sindico',    label: 'Síndico foi informado?',   kind: 'radio', options: ['Sim', 'Não', 'Aguardando retorno'] },
    { id: 'atendente',  label: 'Atendente',                kind: 'atendente' },
  ],
  'bloqueio-exclusao': [
    { id: 'apt',         label: 'Apartamento',                  kind: 'apt',      required: true },
    { id: 'solicitante', label: 'Quem solicitou a exclusão',    kind: 'text',     required: true },
    { id: 'bloqueados',  label: 'Moradores a serem bloqueados', kind: 'textarea', rows: 3 },
    { id: 'checklist',   label: 'Checklist de exclusão',        kind: 'multi-check', options: [
      'Facial negada e excluída',
      'Entrada marcada como bloqueada',
      'Excluir no nome',
      'Dispositivos vinculados ao cadastro',
      'Proprietário com observação',
      'Contato excluído do WhatsApp / transmissão',
    ]},
    { id: 'atendente',   label: 'Atendente',                    kind: 'atendente' },
  ],
}

export const BENTO_LAYOUT: Record<OccurrenceTypeId, BentoSlot> = {
  'solic-controle':    { col: 'span 2', row: 'span 2', tone: 'primary' },
  'bloqueio-exclusao': { col: 'span 2', row: 'span 2', tone: 'danger' },
  'chamado-tecnico':   { col: 'span 2', row: 'span 1', tone: 'warning' },
  imagens:             { col: 'span 2', row: 'span 1', tone: 'primary' },
  'solic-tag':         { col: 'span 1', row: 'span 1', tone: 'muted' },
  'prob-controle':     { col: 'span 1', row: 'span 1', tone: 'muted' },
  'prob-tag':          { col: 'span 1', row: 'span 1', tone: 'muted' },
  barulho:             { col: 'span 1', row: 'span 1', tone: 'warning' },
  'solic-sindico':     { col: 'span 1', row: 'span 1', tone: 'muted' },
  'admin-interno':     { col: 'span 1', row: 'span 1', tone: 'muted' },
  'admin-externo':     { col: 'span 1', row: 'span 1', tone: 'muted' },
}

export const TONE_STYLES: Record<Tone, { accent: string; tint: string }> = {
  primary: { accent: 'var(--color-primary)', tint: 'rgba(59, 130, 246, 0.08)' },
  danger:  { accent: 'var(--color-danger)',  tint: 'rgba(239, 68, 68, 0.06)' },
  warning: { accent: 'var(--color-warning)', tint: 'rgba(245, 158, 11, 0.06)' },
  muted:   { accent: 'var(--color-text-muted)', tint: 'rgba(148, 163, 184, 0.06)' },
}

export const ATENDENTES: string[] = [
  'Larissa Bastos',
  'Rafael Menezes',
  'Camila Okamoto',
  'Diego Vasconcelos',
  'Priscila Tavares',
]

export const SAMPLE_PAYLOAD: Partial<Record<OccurrenceTypeId, Record<string, unknown>>> = {
  'solic-controle': {
    apt: 'Apt 1207 · Bl B',
    solicitante: 'Gustavo Prates',
    'ja-possui': 'Sim — manter',
    usuario: 'Sra. Heloísa Prates',
    veiculo: { marca: 'Honda', modelo: 'HR-V Touring', cor: 'Branco Pérola', placa: 'RNP4C82' },
    atendente: 'Larissa Bastos',
  },
  barulho: {
    apt: 'Apt 804 · Bl A',
    notificado: 'Tentativa sem sucesso',
    sindico: 'Aguardando retorno',
    atendente: 'Rafael Menezes',
  },
}

export const typeMeta = (id: string): OccurrenceTypeMeta | undefined =>
  OCCURRENCE_TYPES.find(t => t.id === id)
