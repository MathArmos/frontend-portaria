import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { LayoutWrapper, MainColumn, MainContent } from './style';

export function DashboardLayout() {
  return (
    <LayoutWrapper>
      <Sidebar />
      <MainColumn>
        <Header />
        <MainContent>
          {/* Outlet is where the child route components will be rendered */}
          <Outlet />
        </MainContent>
      </MainColumn>
    </LayoutWrapper>
  );
}
