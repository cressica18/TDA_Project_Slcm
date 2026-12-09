import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/components/layout';
import {
  Badge,
  Button,
  Card,
  PasswordField,
  TextField,
} from '@/components/ui';
import { useSession } from '@/context/useSession';
import { ApiError } from '@/services';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useSession();

  const [email, setEmail] = useState('aarav.kulkarni@meridian.edu');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  function validateInputs(): boolean {
    const nextErrors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email =
        'Enter a valid institutional email (e.g., name@meridian.edu).';
    }
    if (!password || password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters long.';
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    if (!validateInputs()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const authenticatedUser = await login({ email: email.trim(), password });
      navigate(
        authenticatedUser.role === 'admin' ? '/admin/documents' : '/dashboard',
        { replace: true },
      );
    } catch (error) {
      if (error instanceof ApiError) {
        setSubmitError(error.message);
      } else {
        setSubmitError(
          'Unable to complete sign in right now. Please try again.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  function fillDemoCredentials() {
    setEmail('aarav.kulkarni@meridian.edu');
    setPassword('meridian2026');
    setFieldErrors({});
    setSubmitError(null);
  }

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
              Student Portal Access
            </p>
            <Badge variant="brass">Demo Auth</Badge>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.02em] text-ink-primary sm:text-3xl">
            Sign in to Meridian
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Access your academic profile, semester standing, and evidence-grounded
            policy assistant.
          </p>
        </div>

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {submitError ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-[var(--color-danger-border)] bg-danger-soft px-3.5 py-3 text-xs font-medium text-danger"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{submitError}</span>
              </div>
            ) : null}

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
              disabled={isSubmitting}
              value={email}
              externalError={fieldErrors.email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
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
              disabled={isSubmitting}
              value={password}
              externalError={fieldErrors.password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              errorMessage="Enter your password (at least 8 characters)."
            />

            <div className="pt-1">
              <Button
                type="submit"
                fullWidth
                size="lg"
                loading={isSubmitting}
                rightIcon={
                  isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )
                }
              >
                {isSubmitting ? 'Signing in…' : 'Sign in'}
              </Button>
            </div>
          </form>
        </Card>

        <Card tone="subtle" padding="sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 text-xs text-ink-secondary">
              <p className="font-medium text-ink-primary">
                Seeded Student Credentials
              </p>
              <p className="mt-0.5 font-mono text-[0.6875rem] text-ink-muted">
                aarav.kulkarni@meridian.edu · pass: meridian2026 (use &quot;wrongpass&quot; to test error state)
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              leftIcon={<Sparkles className="h-3.5 w-3.5" />}
              onClick={fillDemoCredentials}
              disabled={isSubmitting}
            >
              Fill demo
            </Button>
          </div>
        </Card>
      </div>
    </AuthLayout>
  );
}
