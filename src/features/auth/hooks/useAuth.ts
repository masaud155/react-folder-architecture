import { useMemo } from 'react';

import type { AuthSession } from '../types/auth.types';

export function useAuth() {
  return useMemo(
    () => ({
      session: null as AuthSession | null,
      isAuthenticated: false,
    }),
    [],
  );
}
