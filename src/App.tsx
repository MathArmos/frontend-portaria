import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DashboardLayout } from './shared/components/layout/DashboardLayout'

// Placeholders for routes
const DashboardHome = () => (
  <div className="bg-white rounded-3xl shadow-sm border border-white/50 p-6 glass-panel min-h-[400px]">
    <h2 className="text-2xl font-semibold text-slate-800">Visão Geral</h2>
    <p className="text-slate-500 mt-2">Dá uma olhada nos dados principais da portaria.</p>
  </div>
)

const PagePlaceholder = ({ title }: { title: string }) => (
  <div className="bg-white rounded-3xl shadow-sm border border-white/50 p-6 glass-panel min-h-[400px]">
    <h2 className="text-2xl font-semibold text-slate-800">{title}</h2>
  </div>
)

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="agent" element={<PagePlaceholder title="Gestão de Agentes" />} />
            <Route path="acesso" element={<PagePlaceholder title="Controle de Acessos" />} />
            <Route path="ocorrencias" element={<PagePlaceholder title="Registro de Ocorrências" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
