import { Sun, Moon } from 'lucide-react';
import { IconButton } from '@/uikit';
import { useThemeStore } from '@/store/theme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();
  return (
    <IconButton onClick={toggleTheme} title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}>
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </IconButton>
  );
}
