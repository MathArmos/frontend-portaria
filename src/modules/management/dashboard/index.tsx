import { useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import {
  DashboardWrapper,
  PageHeader,
  TitleBlock,
  PageTitle,
  PageSubtitle,
  HeaderControls,
  PeriodGroup,
  PeriodPill,
  CondoSelect,
  SectionLabel,
  KpiGrid,
  KpiCardWrapper,
  KpiCardTop,
  KpiCardLabel,
  StatusDot,
  KpiValue,
  KpiCardMeta,
  KpiTarget,
  KpiTrend,
  MiddleRow,
  ChartBlock,
  BlockHeader,
  BlockTitle,
  ChartLegend,
  LegendItem,
  LegendLine,
  RankingBlock,
  RankingColHeaders,
  RankingRow,
  RankingRank,
  RankingName,
  RankingCell,
  BottomRow,
  DetailBlock,
  DataTable,
  Th,
  Tr,
  Td,
  OccStatusBadge,
  TimeOpen,
  StatRow,
  StatLabel,
  StatValue,
  RoiRow,
  RoiValue,
  RoiLabel,
  RoiNote,
  type MetricStatus,
  type Period,
} from './style'

// ─── Mock Data ─────────────────────────────────────────────────────────────

interface DailyMetric {
  label: string
  interactions: number
  resolutionRate: number
}

const MOCK_DAILY: DailyMetric[] = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2026, 2, 14 + i) // Mar 14 → Apr 12
  const isWeekend = [0, 6].includes(d.getDay())
  return {
    label: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`,
    interactions: Math.max(
      60,
      Math.round(
        190 + i * 1.8
        + Math.sin(i * 1.1) * 48
        + Math.cos(i * 2.3) * 22
        + (isWeekend ? -55 : 0)
      )
    ),
    resolutionRate: Math.round(
      86
      + Math.sin(i * 0.9) * 5
      + Math.cos(i * 1.8) * 3
      - (isWeekend ? 2 : 0)
    ),
  }
})

const MOCK_CONDOMINIUMS = [
  { name: 'Ed. Torres Verdes', interactions: 312, resolutionRate: 91, escalations: 1 },
  { name: 'Res. Panorama',     interactions: 287, resolutionRate: 88, escalations: 2 },
  { name: 'Cond. Solar',       interactions: 234, resolutionRate: 85, escalations: 0 },
  { name: 'Vila Augusta',      interactions: 198, resolutionRate: 76, escalations: 4 },
  { name: 'Res. Jardins',      interactions: 176, resolutionRate: 93, escalations: 0 },
  { name: 'Ed. Central',       interactions: 143, resolutionRate: 64, escalations: 7 },
  { name: 'Cond. Norte',       interactions: 122, resolutionRate: 84, escalations: 1 },
  { name: 'Res. Sul',          interactions: 98,  resolutionRate: 90, escalations: 0 },
]

const MOCK_OCCURRENCES = [
  { id: '#4821', category: 'Segurança',  status: 'OPEN',        timeOpen: '3h 12m', condominium: 'Ed. Torres Verdes', urgent: false },
  { id: '#4819', category: 'Manutenção', status: 'IN_PROGRESS', timeOpen: '1d 5h',  condominium: 'Res. Panorama',     urgent: true  },
  { id: '#4815', category: 'Barulho',    status: 'OPEN',        timeOpen: '2d 1h',  condominium: 'Ed. Central',       urgent: true  },
  { id: '#4812', category: 'Entrega',    status: 'IN_PROGRESS', timeOpen: '4h 30m', condominium: 'Vila Augusta',      urgent: false },
  { id: '#4808', category: 'Segurança',  status: 'OPEN',        timeOpen: '6h 45m', condominium: 'Cond. Solar',       urgent: false },
]

const KPI_DATA: {
  label: string
  value: string
  status: MetricStatus
  target: string
  trend: string
  trendPositive: boolean
}[] = [
  { label: 'Taxa de Resolução', value: '87%',   status: 'ok',       target: 'Meta: 85%',     trend: '+2,1%', trendPositive: true  },
  { label: 'Uptime do Agente',  value: '99,8%', status: 'ok',       target: 'Meta: 99%',     trend: '+0,3%', trendPositive: true  },
  { label: 'Filas com Erro',    value: '3',     status: 'warning',  target: 'Meta: 0 jobs',  trend: '+3',    trendPositive: false },
  { label: 'Escalações Abertas',value: '7',     status: 'critical', target: 'Meta: 0',       trend: '+4',    trendPositive: false },
]

// ─── SVG Line Chart ────────────────────────────────────────────────────────

const W = 560, H = 168
const PL = 42, PR = 42, PT = 10, PB = 26
const CW = W - PL - PR
const CH = H - PT - PB

function smooth(pts: { x: number; y: number }[]) {
  return pts.reduce((path, p, i) => {
    if (i === 0) return `M ${p.x},${p.y}`
    const prev = pts[i - 1]
    const mx = (prev.x + p.x) / 2
    return `${path} C ${mx},${prev.y} ${mx},${p.y} ${p.x},${p.y}`
  }, '')
}

function MetricChart({ data }: { data: DailyMetric[] }) {
  const maxI = Math.max(...data.map(d => d.interactions))
  const minI = Math.min(...data.map(d => d.interactions)) * 0.85
  const MIN_R = 60, MAX_R = 100

  const iX = (i: number) => PL + (i / (data.length - 1)) * CW
  const iY = (v: number) => PT + (1 - (v - minI) / (maxI - minI)) * CH
  const rY = (v: number) => PT + (1 - (v - MIN_R) / (MAX_R - MIN_R)) * CH
  const target85Y = rY(85)

  const iPts = data.map((d, i) => ({ x: iX(i), y: iY(d.interactions) }))
  const rPts = data.map((d, i) => ({ x: iX(i), y: rY(d.resolutionRate) }))

  const iPath = smooth(iPts)
  const rPath = smooth(rPts)
  const iArea = `${iPath} L ${iX(data.length - 1)},${PT + CH} L ${PL},${PT + CH} Z`

  // X labels: first, last, weekly
  const xLabels = data
    .map((d, i) => ({ d, i }))
    .filter(({ i }) => i === 0 || i === data.length - 1 || i % 7 === 0)

  // Left y labels (interactions)
  const leftLabels = [minI, (minI + maxI) / 2, maxI]

  // Right y labels (resolution %)
  const rightLabels = [MIN_R, 85, MAX_R]

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height={H}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id="ig" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="var(--color-primary)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Horizontal grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map(t => (
        <line
          key={t}
          x1={PL} y1={PT + t * CH}
          x2={PL + CW} y2={PT + t * CH}
          stroke="var(--color-border-subtle)"
          strokeWidth="1"
        />
      ))}

      {/* 85% target reference */}
      <line
        x1={PL} y1={target85Y}
        x2={PL + CW} y2={target85Y}
        stroke="var(--color-success)"
        strokeWidth="1"
        strokeDasharray="5 4"
        opacity="0.45"
      />

      {/* Interaction area fill */}
      <path d={iArea} fill="url(#ig)" />

      {/* Interaction line */}
      <path d={iPath} fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" />

      {/* Resolution line */}
      <path d={rPath} fill="none" stroke="var(--color-success)" strokeWidth="1.5" strokeLinecap="round" />

      {/* X-axis labels */}
      {xLabels.map(({ d, i }) => (
        <text
          key={i}
          x={iX(i)} y={H - 4}
          textAnchor="middle"
          fontSize="10"
          fill="var(--color-text-subtle)"
          fontFamily="Outfit, sans-serif"
        >
          {d.label}
        </text>
      ))}

      {/* Left y-axis (interactions) */}
      {leftLabels.map((v, i) => (
        <text
          key={i}
          x={PL - 6} y={iY(v) + 4}
          textAnchor="end"
          fontSize="10"
          fill="var(--color-text-subtle)"
          fontFamily="Outfit, sans-serif"
        >
          {Math.round(v)}
        </text>
      ))}

      {/* Right y-axis (resolution %) */}
      {rightLabels.map((v, i) => (
        <text
          key={i}
          x={PL + CW + 6} y={rY(v) + 4}
          textAnchor="start"
          fontSize="10"
          fill="var(--color-text-subtle)"
          fontFamily="Outfit, sans-serif"
        >
          {v}%
        </text>
      ))}
    </svg>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function MetricsDashboard() {
  const [period, setPeriod] = useState<Period>('30d')
  const [condo, setCondo] = useState<string>('all')

  const isAllCondos = condo === 'all'

  // Filter chart data by period
  const chartData =
    period === 'today'
      ? MOCK_DAILY.slice(-1)
      : period === '7d'
      ? MOCK_DAILY.slice(-7)
      : MOCK_DAILY

  const periodLabel =
    period === 'today' ? 'Hoje' : period === '7d' ? 'Últimos 7 dias' : 'Últimos 30 dias'

  return (
    <DashboardWrapper>
      {/* ── Header ── */}
      <PageHeader>
        <TitleBlock>
          <PageTitle>Métricas</PageTitle>
          <PageSubtitle>
            {isAllCondos ? 'Todos os condomínios' : MOCK_CONDOMINIUMS.find(c => c.name === condo)?.name} · {periodLabel}
          </PageSubtitle>
        </TitleBlock>

        <HeaderControls>
          <PeriodGroup>
            {(['today', '7d', '30d'] as Period[]).map(p => (
              <PeriodPill key={p} $active={period === p} onClick={() => setPeriod(p)}>
                {p === 'today' ? 'Hoje' : p === '7d' ? '7 dias' : '30 dias'}
              </PeriodPill>
            ))}
          </PeriodGroup>

          <CondoSelect value={condo} onChange={e => setCondo(e.target.value)}>
            <option value="all">Todos os condomínios</option>
            {MOCK_CONDOMINIUMS.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </CondoSelect>
        </HeaderControls>
      </PageHeader>

      {/* ── Layer 1: Health KPIs ── */}
      <SectionLabel>Saúde do sistema</SectionLabel>
      <KpiGrid>
        {KPI_DATA.map(kpi => (
          <KpiCardWrapper key={kpi.label} $status={kpi.status}>
            <KpiCardTop>
              <KpiCardLabel>{kpi.label}</KpiCardLabel>
              <StatusDot $status={kpi.status} />
            </KpiCardTop>
            <KpiValue>{kpi.value}</KpiValue>
            <KpiCardMeta>
              <KpiTarget>{kpi.target}</KpiTarget>
              <KpiTrend $positive={kpi.trendPositive}>
                {kpi.trendPositive
                  ? <TrendingUp size={11} />
                  : <TrendingDown size={11} />}
                {kpi.trend}
              </KpiTrend>
            </KpiCardMeta>
          </KpiCardWrapper>
        ))}
      </KpiGrid>

      {/* ── Layer 2: Performance ── */}
      <SectionLabel>Desempenho do período</SectionLabel>
      <MiddleRow>
        {/* Chart */}
        <ChartBlock>
          <BlockHeader>
            <BlockTitle>Volume de interações</BlockTitle>
            <ChartLegend>
              <LegendItem>
                <LegendLine $color="var(--color-primary)" />
                Interações
              </LegendItem>
              <LegendItem>
                <LegendLine $color="var(--color-success)" />
                Taxa resolução
              </LegendItem>
              <LegendItem>
                <LegendLine $color="var(--color-success)" $dashed />
                Meta 85%
              </LegendItem>
            </ChartLegend>
          </BlockHeader>
          <MetricChart data={chartData} />
        </ChartBlock>

        {/* Ranking or Relative Position */}
        <RankingBlock>
          <BlockHeader>
            <BlockTitle>
              {isAllCondos ? 'Ranking por volume' : 'Posição relativa'}
            </BlockTitle>
          </BlockHeader>

          <RankingColHeaders>
            <span>#</span>
            <span>Condomínio</span>
            <span style={{ textAlign: 'right' }}>Interact.</span>
            <span style={{ textAlign: 'right' }}>Exemplo.</span>
            <span style={{ textAlign: 'right' }}>Escal.</span>
          </RankingColHeaders>

          {(isAllCondos
            ? MOCK_CONDOMINIUMS
            : MOCK_CONDOMINIUMS.filter(c => c.name === condo)
          ).map((c, i) => (
            <RankingRow key={c.name} $alert={c.resolutionRate < 70}>
              <RankingRank>{i + 1}</RankingRank>
              <RankingName>{c.name}</RankingName>
              <RankingCell>{c.interactions}</RankingCell>
              <RankingCell $alert={c.resolutionRate < 70}>
                {c.resolutionRate}%
              </RankingCell>
              <RankingCell $alert={c.escalations > 3}>
                {c.escalations}
              </RankingCell>
            </RankingRow>
          ))}
        </RankingBlock>
      </MiddleRow>

      {/* ── Layer 3: Operational detail ── */}
      <SectionLabel>Detalhes operacionais</SectionLabel>
      <BottomRow>
        {/* Open occurrences */}
        <DetailBlock>
          <BlockTitle style={{ marginBottom: 16 }}>Ocorrências abertas</BlockTitle>
          <DataTable>
            <thead>
              <tr>
                <Th>ID</Th>
                <Th>Categoria</Th>
                {isAllCondos && <Th>Condomínio</Th>}
                <Th>Status</Th>
                <Th>Aberta há</Th>
              </tr>
            </thead>
            <tbody>
              {MOCK_OCCURRENCES.map(occ => (
                <Tr key={occ.id}>
                  <Td style={{ color: 'var(--color-text-muted)', fontSize: 12 }}>{occ.id}</Td>
                  <Td>{occ.category}</Td>
                  {isAllCondos && (
                    <Td style={{ color: 'var(--color-text-muted)', fontSize: 12 }}>
                      {occ.condominium}
                    </Td>
                  )}
                  <Td>
                    <OccStatusBadge $status={occ.status}>
                      {occ.status === 'OPEN' ? 'Aberta' : 'Em andamento'}
                    </OccStatusBadge>
                  </Td>
                  <Td>
                    <TimeOpen $urgent={occ.urgent}>{occ.timeOpen}</TimeOpen>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </DataTable>
        </DetailBlock>

        {/* Access control */}
        <DetailBlock>
          <BlockTitle style={{ marginBottom: 4 }}>Controle de acesso</BlockTitle>
          <StatRow>
            <StatLabel>Acessos hoje</StatLabel>
            <StatValue>47</StatValue>
          </StatRow>
          <StatRow>
            <StatLabel>Visitantes fixos</StatLabel>
            <StatValue>156</StatValue>
          </StatRow>
          <StatRow>
            <StatLabel>Bloqueios ativos</StatLabel>
            <StatValue $variant="danger">2</StatValue>
          </StatRow>
          <StatRow>
            <StatLabel>Falhas de reconhecimento</StatLabel>
            <StatValue $variant="warning">8</StatValue>
          </StatRow>
        </DetailBlock>

        {/* ROI */}
        <DetailBlock>
          <BlockTitle style={{ marginBottom: 4 }}>ROI estimado</BlockTitle>
          <RoiRow>
            <RoiValue>312h</RoiValue>
            <RoiLabel>Horas de porteiro economizadas</RoiLabel>
            <RoiNote>no período selecionado</RoiNote>
          </RoiRow>
          <RoiRow>
            <RoiValue>R$ 0,18</RoiValue>
            <RoiLabel>Custo por interação</RoiLabel>
            <RoiNote>tokens + infraestrutura</RoiNote>
          </RoiRow>
          <RoiRow>
            <RoiValue>R$ 214,50</RoiValue>
            <RoiLabel>Custo total de tokens</RoiLabel>
            <RoiNote>GPT-4o — 1.570 conversas</RoiNote>
          </RoiRow>
        </DetailBlock>
      </BottomRow>
    </DashboardWrapper>
  )
}
