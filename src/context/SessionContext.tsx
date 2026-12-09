import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { MOCK_ADMIN_USER, MOCK_STUDENT_USER } from '@/mock';
import type { UserProfile, UserRole } from '@/types';
import { SessionContext, type SessionContextValue } from './useSession';

const USER_BY_ROLE: Record<UserRole, UserProfile> = {
  student: MOCK_STUDENT_USER,
  admin: MOCK_ADMIN_USER,
};

export function SessionProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>('student');
  const [customEmail, setCustomEmail] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  const switchRole = useCallback((nextRole: UserRole) => {
    setRole(nextRole);
    setCustomEmail(null);
    setIsAuthenticated(true);
  }, []);

  const signInDemo = useCallback((email: string, nextRole: UserRole = 'student') => {
    setRole(nextRole);
    setCustomEmail(email.trim() || null);
    setIsAuthenticated(true);
  }, []);

  const signOut = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  const value = useMemo<SessionContextValue>(() => {
    const baseUser = USER_BY_ROLE[role];
    const user: UserProfile = customEmail
      ? { ...baseUser, email: customEmail }
      : baseUser;

    return {
      user,
      isAuthenticated,
      switchRole,
      signInDemo,
      signOut,
    };
  }, [role, customEmail, isAuthenticated, switchRole, signInDemo, signOut]);

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}
