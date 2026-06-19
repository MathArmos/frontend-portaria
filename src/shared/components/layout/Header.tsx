import { Search, Bell, Settings } from 'lucide-react';
import { InputWrapper, InputIcon, Input } from '@/uikit';
import {
  HeaderWrapper,
  TopActions,
  ProfileSection,
  AvatarInfo,
  AvatarImageWrapper,
  NotificationDot,
} from './style';
import { IconButton } from '@/uikit';
import { Text, Caption } from '@/uikit';
import { ThemeToggle } from '@/shared/components/ThemeToggle';

export function Header() {
  return (
    <HeaderWrapper>
      {/* Search Bar */}
      <div style={{ flex: 1, maxWidth: '500px' }}>
        <InputWrapper>
          <InputIcon>
            <Search size={20} />
          </InputIcon>
          <Input type="text" placeholder="Search" $hasIcon />
        </InputWrapper>
      </div>

      {/* Right Actions & Profile */}
      <TopActions>
        {/* Actions */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <ThemeToggle />
          <IconButton>
            <Bell size={20} />
            <NotificationDot />
          </IconButton>
          <IconButton>
            <Settings size={20} />
          </IconButton>
        </div>

        {/* Profile */}
        <ProfileSection>
          <AvatarInfo>
            <Text $weight="semibold" $size="sm">
              Admin
            </Text>
            <Caption>admin@portaria.co</Caption>
          </AvatarInfo>
          <AvatarImageWrapper>
            <img
              src="https://api.dicebear.com/7.x/notionists/svg?seed=Admin&backgroundColor=f8fafc"
              alt="User Avatar"
            />
          </AvatarImageWrapper>
        </ProfileSection>
      </TopActions>
    </HeaderWrapper>
  );
}
