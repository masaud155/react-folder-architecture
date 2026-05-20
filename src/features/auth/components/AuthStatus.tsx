import { useAuth } from '../hooks/useAuth';

export function AuthStatus() {
  const { isAuthenticated } = useAuth();

  return <span>{isAuthenticated ? 'Signed in' : 'Guest'}</span>;
}
