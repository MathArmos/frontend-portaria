import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { DashboardLayout } from '@/shared/components/layout/DashboardLayout';
import { GlassPanel, Heading } from '@/uikit';
import { useAuthStore } from '@/store/auth';

const PagePlaceholder = ({ title }: { title: string }) => (
  <GlassPanel style={{ minHeight: '400px' }}>
    <Heading $size="lg">{title}</Heading>
  </GlassPanel>
);

const LoginPage = lazy(() => import('@/modules/auth/LoginPage'));
const OccurrencesModule = lazy(() => import('@/modules/occurrences'));
const DevicesModule = lazy(() => import('@/modules/devices'));
const ResidentProfile = lazy(() => import('@/modules/quality/ResidentProfile'));
const MetricsDashboard = lazy(() => import('@/modules/management/dashboard'));

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <Suspense fallback={null}>
              <LoginPage />
            </Suspense>
          }
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <Suspense fallback={null}>
                <MetricsDashboard />
              </Suspense>
            }
          />
          <Route path="agent" element={<PagePlaceholder title="Gestão de Agentes" />} />
          <Route
            path="acesso"
            element={
              <Suspense fallback={null}>
                <DevicesModule />
              </Suspense>
            }
          />
          <Route
            path="ocorrencias"
            element={
              <Suspense fallback={null}>
                <OccurrencesModule />
              </Suspense>
            }
          />
          <Route
            path="qualidade/morador/:id"
            element={
              <Suspense fallback={null}>
                <ResidentProfile />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
