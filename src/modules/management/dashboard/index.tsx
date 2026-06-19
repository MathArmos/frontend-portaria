import { DashboardWrapper, PageHeader, Crumb } from './style';

export default function MetricsDashboard() {
  return (
    <DashboardWrapper>
      <PageHeader>
        <Crumb>
          Operação <span className="sep">/</span> <strong>Dashboard</strong>
        </Crumb>
      </PageHeader>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          minHeight: '55vh',
          gap: '0.85rem',
        }}
      >
        <div style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.01em' }}>
          Em breve
        </div>
        <div style={{ fontSize: '0.95rem', maxWidth: 440, lineHeight: 1.6, opacity: 0.55 }}>
          O painel de métricas operacionais está em desenvolvimento e será liberado em breve, com
          indicadores de resolução, fila e escalonamento em tempo real.
        </div>
      </div>
    </DashboardWrapper>
  );
}
