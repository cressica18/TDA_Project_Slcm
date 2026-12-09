import { createContext, useContext } from 'react';
import type { AuthSession, UserRole } from '@/types';

export interface SessionContextValue extends AuthSession {
  switchRole: (role: UserRole) => void;
  signInDemo: (email: string, role?: UserRole) => void;
  signOut: () => void;
}

export const SessionContext = createContext<SessionContextValue | null>(null);

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
}

