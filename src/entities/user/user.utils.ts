import type { User } from './user.types';

export function getUserDisplayName(user: Pick<User, 'name' | 'email'>): string {
  return user.name.trim() || user.email;
}
