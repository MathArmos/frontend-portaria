import styled from 'styled-components'
import { NavLink } from 'react-router-dom'

// ─── DashboardLayout ───────────────────────────────────────────────────────

export const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: var(--color-bg);
  overflow: hidden;
  padding: 8px;
  gap: 8px;
`

export const MainColumn = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
`

export const MainContent = styled.main`
  flex: 1;
  overflow: auto;
  padding: 16px 32px;
  @media (max-width: 640px) {
    padding: 16px;
  }
`

// ─── Header ────────────────────────────────────────────────────────────────

export const HeaderWrapper = styled.header`
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  background: transparent;
`

export const TopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`

export const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-left: 24px;
  border-left: 1px solid rgba(148, 163, 184, 0.4);
`

export const AvatarInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`

export const AvatarImageWrapper = styled.div`
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: #e2e8f0;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  border: 2px solid #ffffff;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const NotificationDot = styled.span`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 8px;
  height: 8px;
  background-color: var(--color-danger);
  border-radius: var(--radius-full);
  border: 2px solid #ffffff;
`

// ─── Sidebar ───────────────────────────────────────────────────────────────

export const SidebarWrapper = styled.aside`
  width: 256px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 16px;
`

export const BrandArea = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px;
  margin-bottom: 40px;
`

export const BrandLogo = styled.div`
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  background: linear-gradient(to top right, var(--color-primary), #60a5fa);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  color: #ffffff;
  font-weight: 700;
  font-size: 14px;
`

export const NavMenu = styled.nav`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
  font-weight: 500;
  color: #64748b;
  text-decoration: none;

  &:hover {
    background: rgba(255, 255, 255, 0.5);
    color: var(--color-text);
  }

  &.active {
    background: var(--color-danger);
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
  }

  svg {
    width: 20px;
    height: 20px;
  }
`

export const SidebarFooter = styled.div`
  border-top: 1px solid rgba(148, 163, 184, 0.2);
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
`

export const FooterButton = styled.button<{ $danger?: boolean }>`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: none;
  background: transparent;
  color: ${({ $danger }) => ($danger ? 'var(--color-danger)' : '#64748b')};
  font-weight: 500;
  font-family: inherit;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.5);
    color: ${({ $danger }) => ($danger ? '#dc2626' : 'var(--color-text)')};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`
