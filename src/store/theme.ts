import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark';

interface ThemeStore {
  theme: Theme;
  toggleTheme: () => void;
}

const applyTheme = (theme: Theme) => {
  document.documentElement.setAttribute('data-theme', theme);
};

// Apply stored theme immediately on module load to prevent FOUC
try {
  const raw = localStorage.getItem('portaria-theme');
  if (raw) {
    const parsed = JSON.parse(raw);
    const stored: Theme = parsed?.state?.theme;
    if (stored === 'light' || stored === 'dark') applyTheme(stored);
  }
} catch {
  /* ignore */
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: 'light',
      toggleTheme: () => {
        const next: Theme = get().theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
        set({ theme: next });
      },
    }),
    {
      name: 'portaria-theme',
      onRehydrateStorage: () => (state) => {
        if (state) applyTheme(state.theme);
      },
    },
  ),
);
