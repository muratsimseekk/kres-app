import apiClient from './client';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  tckn?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    role: string;
    firstName: string;
    lastName: string;
  };
}

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },

  refresh: async (refreshToken: string): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  // Veli girişi için email ile veli bulma
  findVeliByEmail: async (email: string) => {
    const response = await apiClient.get(`/veli/email/${email}`);
    return response.data;
  },

  // Eğitimci girişi için email ile eğitimci bulma
  findEgitimciByEmail: async (email: string) => {
    const response = await apiClient.get(`/egitimci/email/${email}`);
    return response.data;
  },
};
