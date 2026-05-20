import { httpClient } from '@/lib/http';

import type { AuthSession, LoginCredentials } from '../types/auth.types';

export async function login(credentials: LoginCredentials): Promise<AuthSession> {
  return httpClient.post<AuthSession>('/auth/login', credentials);
}
