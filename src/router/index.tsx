import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { DashboardLayout } from '@/shared/components/layout/DashboardLayout';
import { GlassPanel, Heading } from '@/uikit';

const PagePlaceholder = ({ title }: { title: string }) => (
  <GlassPanel style={{ minHeight: '400px' }}>
    <Heading $size="lg">{title}</Heading>
  </GlassPanel>
);

const OccurrencesModule = lazy(() => import('@/modules/occurrences'));
const DevicesModule = lazy(() => import('@/modules/devices'));
const ResidentProfile = lazy(() => import('@/modules/quality/ResidentProfile'));
const MetricsDashboard = lazy(() => import('@/modules/management/dashboard'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Suspense fallback={null}><MetricsDashboard /></Suspense>} />
          <Route path="agent" element={<PagePlaceholder title="Gestão de Agentes" />} />
          <Route path="acesso" element={<Suspense fallback={null}><DevicesModule /></Suspense>} />
          <Route path="ocorrencias" element={<Suspense fallback={null}><OccurrencesModule /></Suspense>} />
          <Route path="qualidade/morador/:id" element={<Suspense fallback={null}><ResidentProfile /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
