import { api } from '@/lib/api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  role: string;
  organizationId: string | null;
}

export const authService = {
  login: async (credentials: LoginCredentials) => {
    return api.post<User>('/auth/login', credentials);
  },

  logout: async () => {
    return api.post('/auth/logout');
  },

  refresh: async () => {
    return api.post('/auth/refresh');
  },

  getMe: async (): Promise<User> => {
    return api.get<User>('/auth/me');
  },
};
