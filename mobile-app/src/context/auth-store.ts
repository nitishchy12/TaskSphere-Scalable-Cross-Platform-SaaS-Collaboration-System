import * as SecureStore from "expo-secure-store";
import { create } from "zustand";
import { api, setAuthToken } from "../api/client";
import { User } from "../types";

type AuthState = {
  token: string | null;
  user: User | null;
  loading: boolean;
  bootstrap: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const TOKEN_KEY = "tasksphere_token";

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  loading: true,
  bootstrap: async () => {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    if (token) {
      setAuthToken(token);
      set({ token });
    }
    set({ loading: false });
  },
  login: async (email, password) => {
    const response = await api.post("/api/auth/login", { email, password });
    const { token, user } = response.data;
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    setAuthToken(token);
    set({ token, user });
  },
  register: async (name, email, password) => {
    const response = await api.post("/api/auth/register", { name, email, password, role: "ADMIN" });
    const { token, user } = response.data;
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    setAuthToken(token);
    set({ token, user });
  },
  logout: async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    setAuthToken(null);
    set({ token: null, user: null });
  }
}));
