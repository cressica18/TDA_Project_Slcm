export type UserRole = 'student' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  registrationNumber: string;
  department: string;
  program: string;
  semester: number | null;
  academicYear: string;
  advisorName?: string;
  standing?: string;
}

export interface AuthSession {
  user: UserProfile;
  isAuthenticated: boolean;
}

