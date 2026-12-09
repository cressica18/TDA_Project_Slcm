import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/components/layout';
import {
  Button,
  Card,
  PasswordField,
  SelectField,
  TextField,
} from '@/components/ui';
import { useSession } from '@/context/useSession';
import type { UserRole } from '@/types';

export function LoginPage() {
  const navigate = useNavigate();
  const { signInDemo } = useSession();
  const [email, setEmail] = useState('aarav.kulkarni@meridian.edu');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    signInDemo(email, role);
    navigate(role === 'admin' ? '/admin/documents' : '/dashboard');
  }

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
            Single Sign-On · Scaffold
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-ink-primary sm:text-3xl">
            Sign in to Meridian
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Access your academic profile, policy assistant, and institutional
            records.
          </p>
        </div>

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <TextField
              id="login-email"
              name="email"
              type="email"
              label="Institutional email"
              hint="Format: name@meridian.edu"
              autoComplete="username"
              spellCheck={false}
              enterKeyHint="next"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              errorMessage="Enter an email address in the format name@meridian.edu."
            />

            <PasswordField
              id="login-password"
              name="password"
              label="Password"
              hint="Minimum 8 characters"
              autoComplete="current-password"
              enterKeyHint="done"
              minLength={8}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              errorMessage="Enter your password (at least 8 characters)."
            />

            <SelectField
              id="login-role"
              label="Session workspace role"
              hint="Preview Student or Admin shell routes during Phase 1"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              options={[
                { value: 'student', label: 'Student Portal' },
                { value: 'admin', label: 'Admin — Document Governance' },
              ]}
            />

            <div className="pt-1">
              <Button
                type="submit"
                fullWidth
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Sign in
              </Button>
            </div>
          </form>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span>Authentication endpoint integration scheduled for Phase 2.</span>
          <button
            type="button"
            onClick={() => {
              signInDemo('aarav.kulkarni@meridian.edu', 'student');
              navigate('/dashboard');
            }}
            className="font-medium text-accent underline-offset-4 hover:underline cursor-pointer"
          >
            Enter portal preview
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
