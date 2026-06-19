import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '@/shared/services/api';

interface AuthState {
  token: string | null;
  operatorId: string | null;
  tenantId: string | null;
  role: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      operatorId: null,
      tenantId: null,
      role: null,
      isAuthenticated: false,

      login: async (email, password) => {
        const tenantId = import.meta.env.VITE_TENANT_ID;
        const { data } = await api.post<{ token: string }>('/auth/operator/login', {
          tenantId,
          email,
          password,
        });
        const payload = JSON.parse(atob(data.token.split('.')[1]));
        set({
          token: data.token,
          operatorId: payload.operatorId ?? null,
          tenantId: payload.tenantId ?? null,
          role: payload.role ?? null,
          isAuthenticated: true,
        });
      },

      logout: () =>
        set({ token: null, operatorId: null, tenantId: null, role: null, isAuthenticated: false }),
    }),
    { name: 'portaria-auth' },
  ),
);
