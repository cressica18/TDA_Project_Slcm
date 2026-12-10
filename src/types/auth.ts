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
  cgpa?: string;
  creditsCompleted?: number;
  creditsRequired?: number;
}

export interface AuthSession {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthMeResponse {
  user: UserProfile;
  csrfToken?: string;
}
