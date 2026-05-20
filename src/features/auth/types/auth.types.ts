import type { User } from '@/entities/user';

export type LoginCredentials = {
  email: string;
  password: string;
};

export type AuthSession = {
  accessToken: string;
  user: User;
};
