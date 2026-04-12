import { LayoutDashboard, Users, ShieldAlert, HelpCircle, LogOut, AlertTriangle } from 'lucide-react';
import { Heading } from '@/uikit';
import {
  SidebarWrapper,
  BrandArea,
  BrandLogo,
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

export function Sidebar() {
  return (
    <SidebarWrapper>
      {/* Brand Logo */}
      <BrandArea>
        <BrandLogo>P</BrandLogo>
        <Heading $size="md" $weight="bold">Portaria</Heading>
      </BrandArea>

      {/* Main Navigation */}
      <NavMenu>
        {navItems.map((item) => (
          <StyledNavLink
            key={item.name}
            to={item.path}
          >
            <item.icon />
            <span>{item.name}</span>
            {item.name === 'Ocorrências' && <SidebarBadge>3</SidebarBadge>}
          </StyledNavLink>
        ))}
      </NavMenu>

      {/* Bottom Footer Links */}
      <SidebarFooter>
        <FooterButton>
          <HelpCircle />
          <span>Help</span>
        </FooterButton>
        <FooterButton $danger>
          <LogOut />
          <span>Log Out</span>
        </FooterButton>
      </SidebarFooter>
    </SidebarWrapper>
  );
}
