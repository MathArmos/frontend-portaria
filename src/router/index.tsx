import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { DashboardLayout } from '@/shared/components/layout/DashboardLayout';
import { GlassPanel, Heading, TextMuted } from '@/uikit';

// Placeholders for routes
const DashboardHome = () => (
  <GlassPanel style={{ minHeight: '400px' }}>
    <Heading $size="lg">Visão Geral</Heading>
    <TextMuted style={{ marginTop: '8px' }}>
      Dá uma olhada nos dados principais da portaria.
    </TextMuted>
  </GlassPanel>
);

const PagePlaceholder = ({ title }: { title: string }) => (
  <GlassPanel style={{ minHeight: '400px' }}>
    <Heading $size="lg">{title}</Heading>
  </GlassPanel>
);

const OccurrencesModule = lazy(() => import('@/modules/occurrences'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="agent" element={<PagePlaceholder title="Gestão de Agentes" />} />
          <Route path="acesso" element={<PagePlaceholder title="Controle de Acessos" />} />
          <Route path="ocorrencias" element={<Suspense fallback={null}><OccurrencesModule /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
