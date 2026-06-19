import {
  LayoutDashboard,
  Users,
  ShieldAlert,
  AlertTriangle,
  HelpCircle,
  LogOut,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';
import { useQuery } from '@tanstack/react-query';
import { occurrenceService } from '@/shared/services/occurrence.service';
import {
  SidebarWrapper,
  BrandArea,
  BrandMark,
  BrandText,
  BrandName,
  BrandTagline,
  NavMenu,
  StyledNavLink,
  SidebarBadge,
  SidebarFooter,
  FooterButton,
} from './style';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Agent', icon: Users, path: '/agent' },
  { name: 'Acesso', icon: ShieldAlert, path: '/acesso' },
  { name: 'Ocorrências', icon: AlertTriangle, path: '/ocorrencias' },
];

function AetherisLogo() {
  return (
    <svg viewBox="0 0 120 120" width="32" height="32" aria-hidden="true">
      <path
        d="M 30 92 L 30 52 A 30 30 0 0 1 90 52 L 90 92"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="square"
      />
      <circle cx="60" cy="62" r="6" fill="currentColor" />
    </svg>
  );
}

export function Sidebar() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const { data: occurrences = [] } = useQuery({
    queryKey: ['occurrences'],
    queryFn: occurrenceService.getAll,
  });

  const openCount = occurrences.filter((occ) => occ.status === 'OPEN').length;

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <SidebarWrapper>
      <BrandArea>
        <BrandMark>
          <AetherisLogo />
        </BrandMark>
        <BrandText>
          <BrandName>Aetheris</BrandName>
          <BrandTagline>guardian agent</BrandTagline>
        </BrandText>
      </BrandArea>

      <NavMenu>
        {navItems.map((item) => (
          <StyledNavLink key={item.name} to={item.path}>
            <item.icon />
            <span>{item.name}</span>
            {item.name === 'Ocorrências' && openCount > 0 && (
              <SidebarBadge>{openCount}</SidebarBadge>
            )}
          </StyledNavLink>
        ))}
      </NavMenu>

      <SidebarFooter>
        <FooterButton>
          <HelpCircle />
          <span>Help</span>
        </FooterButton>
        <FooterButton $danger onClick={handleLogout}>
          <LogOut />
          <span>Log Out</span>
        </FooterButton>
      </SidebarFooter>
    </SidebarWrapper>
  );
}
