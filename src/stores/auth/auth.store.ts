import { create, StateCreator } from "zustand";
import type { AuthStatus, User } from "../../interfaces";
import { AuthService } from "../../services/auth.services";
import { devtools, persist } from "zustand/middleware";

export interface AuthState {
  status: AuthStatus;

  token?: string;
  user?: User;

  loginUser: (email: string, password: string) => Promise<void>;
  checkAuthStatus: () => Promise<void>;
  logout: () => void;
}

export const storeApi: StateCreator<AuthState> = (set, get) => ({
  status: 'pending',

  token: undefined,
  user: undefined,

  loginUser: async (email: string, password: string) => {
    try {
      const { token, ...user } = await AuthService.login(email, password);
      set({ status: 'authorized', token, user });
    } catch (error: any) {
      get().logout();
      throw error
    }
  },
  checkAuthStatus: async () => {
    try {
      const { token, ...user } = await AuthService.checkStatus()
      set({ status: 'authorized', token, user });
    } catch (error) {
      get().logout();
      throw 'Unauthrized'
    }
  },
  logout: () => set({ status: 'unauthorized', token: undefined, user: undefined })
});

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      storeApi,
      { name: 'auth-store' }
    )
  )
)
