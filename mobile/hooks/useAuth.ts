import { create } from "zustand";
import * as SecureStore from "expo-secure-store";
import { apiService } from "../services/api";

interface RegisterData {
  username: string;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  billing_address: string;
}

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  userId: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  refreshTokenFn: () => Promise<boolean>;
}

export const useAuth = create<AuthState>((set, get) => ({
  token: null,
  refreshToken: null,
  userId: null,
  isLoading: true,
  error: null,

  checkAuth: async () => {
    try {
      const storedToken = await SecureStore.getItemAsync("token");
      const storedRefreshToken = await SecureStore.getItemAsync("refreshToken");
      const storedUserId = await SecureStore.getItemAsync("userId");

      if (storedToken && storedRefreshToken && storedUserId) {
        set({
          token: storedToken,
          refreshToken: storedRefreshToken,
          userId: storedUserId,
          isLoading: false,
          error: null,
        });
      } else {
        set({ isLoading: false, error: null });
      }
    } catch (error) {
      console.error("Auth check error:", error);
      set({
        isLoading: false,
        error: "Erreur lors de la vérification de l'authentification",
      });
    }
  },

  register: async (data: RegisterData) => {
    try {
      await apiService.register(data);
      set({ error: null });
      return true;
    } catch (error) {
      console.error("Register error:", error);
      set({ error: "Échec de l'inscription. Vérifiez vos informations." });
      return false;
    }
  },

  login: async (email, password) => {
    try {
      console.log("Login attempt with email:", email);
      const data = await apiService.login(email, password);
      console.log("Login response:", data);
      await SecureStore.setItemAsync("token", data.access);
      await SecureStore.setItemAsync("refreshToken", data.refresh);
      await SecureStore.setItemAsync("userId", String(data.id));

      set({
        token: data.access,
        refreshToken: data.refresh,
        userId: String(data.id),
        error: null,
      });
      return true;
    } catch (error) {
      console.error("Login error:", error);
      set({ error: "Identifiants incorrects ou problème réseau." });
      return false;
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync("token");
    await SecureStore.deleteItemAsync("refreshToken");
    await SecureStore.deleteItemAsync("userId");

    set({ token: null, refreshToken: null, userId: null, error: null });
  },

  refreshTokenFn: async () => {
    try {
      const refreshToken = get().refreshToken;
      if (!refreshToken) {
        console.warn("Pas de refresh token disponible.");
        return false;
      }

      const data = await apiService.refreshToken(refreshToken);
      await SecureStore.setItemAsync("token", data.access);
      set({ token: data.access, error: null });
      return true;
    } catch (error) {
      console.error("Refresh token error:", error);
      await SecureStore.deleteItemAsync("token");
      await SecureStore.deleteItemAsync("refreshToken");
      await SecureStore.deleteItemAsync("userId");
      set({
        token: null,
        refreshToken: null,
        userId: null,
        error: "Impossible de rafraîchir le token. Veuillez vous reconnecter.",
      });
      return false;
    }
  },
}));
