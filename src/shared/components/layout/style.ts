import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

// ─── DashboardLayout ───────────────────────────────────────────────────────

export const LayoutWrapper = styled.div`
  display: flex;
  height: 100dvh;
  background-color: var(--color-bg);
  overflow: hidden;
  padding: 8px;
  gap: 8px;
`;

export const MainColumn = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
`;

export const MainContent = styled.main`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px 32px;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (max-width: 640px) {
    padding: 16px;
  }
`;

// ─── Header ────────────────────────────────────────────────────────────────

export const HeaderWrapper = styled.header`
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  background: transparent;
`;

export const TopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

export const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-left: 24px;
  border-left: 1px solid var(--color-border-strong);
`;

export const AvatarInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

export const AvatarImageWrapper = styled.div`
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: var(--color-surface-raised);
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  border: 2px solid var(--color-surface);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const NotificationDot = styled.span`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 8px;
  height: 8px;
  background-color: var(--color-danger);
  border-radius: var(--radius-full);
  border: 2px solid var(--color-surface);
`;

// ─── Sidebar ───────────────────────────────────────────────────────────────

export const SidebarWrapper = styled.aside`
  width: 256px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 16px;
`;

export const BrandArea = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 6px;
  margin-bottom: 28px;
`;

export const BrandMark = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
`;

export const BrandName = styled.span`
  font-family: 'Fraunces', serif;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.1;
  color: var(--color-text);
`;

export const BrandTagline = styled.span`
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.06em;
  text-transform: lowercase;
  color: var(--color-text-subtle);
`;

export const NavMenu = styled.nav`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  transition:
    background 0.15s,
    color 0.15s;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;

  &:hover {
    background: var(--color-hover-bg);
    color: var(--color-text);
  }

  &.active {
    background: var(--color-primary);
    color: #ffffff;
  }

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    opacity: 0.9;
  }
`;

export const SidebarBadge = styled.span`
  background: var(--color-primary);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: var(--radius-full);
  margin-left: auto;
`;

export const SidebarFooter = styled.div`
  border-top: 1px solid var(--color-border-subtle);
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
`;

export const FooterButton = styled.button<{ $danger?: boolean }>`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: ${({ $danger }) => ($danger ? 'var(--color-danger)' : 'var(--color-text-muted)')};
  font-weight: 500;
  font-family: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s;

  &:hover {
    background: var(--color-hover-bg);
    color: ${({ $danger }) => ($danger ? '#dc2626' : 'var(--color-text)')};
  }

  svg {
    width: 16px;
    height: 16px;
    opacity: 0.9;
  }
`;
