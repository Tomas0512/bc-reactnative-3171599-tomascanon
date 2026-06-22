// ============================================
// AUTH SERVICE — Llamadas a la API de autenticación
// ============================================
import axios from 'axios';
import type { AuthResponse, LoginCredentials, RegisterData } from '../types';
import { api } from './api';

const BASE_URL = 'https://dummyjson.com';

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(`${BASE_URL}/auth/login`, {
    username: credentials.username,
    password: credentials.password,
    expiresInMins: 30,
  });
  return data;
}

export async function register(_data: RegisterData): Promise<AuthResponse> {
  await new Promise(resolve => setTimeout(resolve, 800));
  return {
    id: Math.floor(Math.random() * 1000),
    username: _data.username,
    email: _data.email,
    firstName: _data.firstName ?? _data.username,
    lastName: _data.lastName ?? '',
    image: '',
    accessToken: 'mock-access-token',
    refreshToken: 'mock-refresh-token',
  };
}

export async function refreshTokens(refreshToken: string): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(`${BASE_URL}/auth/refresh`, {
    refreshToken,
    expiresInMins: 30,
  });
  return data;
}

/**
 * Obtiene el perfil del usuario autenticado.
 * Ya implementado para que veas el interceptor de auth en acción.
 */
export async function getProfile(): Promise<AuthResponse> {
  const { data } = await api.get<AuthResponse>(`${BASE_URL}/auth/me`);
  return data;
}
