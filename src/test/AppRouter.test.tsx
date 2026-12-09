import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { SessionProvider } from '@/context/SessionContext';
import { AppRouter } from '@/routes/AppRouter';

function renderAtRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <SessionProvider>
        <AppRouter />
      </SessionProvider>
    </MemoryRouter>,
  );
}

describe('Meridian SLCM Phase 1 Routes & Shell', () => {
  it('renders the student dashboard with profile and recent conversations', async () => {
    renderAtRoute('/dashboard');

    const main = screen.getByRole('main');
    expect(
      within(main).getByRole('heading', {
        name: /Academic Overview, Aarav Kulkarni/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(main).getByText(/Computer Science & Engineering/i),
    ).toBeInTheDocument();

    expect(
      await within(main).findByText(
        /Medical condonation threshold for lab courses/i,
      ),
    ).toBeInTheDocument();
  });

  it('renders the /chat workspace and loads a cited conversation on /chat/:id', async () => {
    renderAtRoute('/chat/conv-attendance-medical');

    const main = screen.getByRole('main');
    expect(
      await within(main).findByRole('heading', {
        name: /Medical condonation threshold for lab courses/i,
      }),
    ).toBeInTheDocument();
    expect(within(main).getByText(/POL-ACD-104/i)).toBeInTheDocument();
    expect(within(main).getByText(/Answered from Policy/i)).toBeInTheDocument();
  });

  it('renders the admin document registry and supports status filtering', async () => {
    const user = userEvent.setup();
    renderAtRoute('/admin/documents');

    const main = screen.getByRole('main');
    expect(
      within(main).getByRole('heading', { name: /College Policy Documents/i }),
    ).toBeInTheDocument();
    expect(
      await within(main).findByText(/Undergraduate Academic Regulations/i),
    ).toBeInTheDocument();

    await user.click(within(main).getByRole('button', { name: /^Failed$/i }));
    expect(
      within(main).getByText(/Merit-cum-Means Scholarship/i),
    ).toBeInTheDocument();
    expect(
      within(main).queryByText(/Undergraduate Academic Regulations/i),
    ).not.toBeInTheDocument();
  });

  it('renders the /login form with accessible labels and password toggle', async () => {
    const user = userEvent.setup();
    renderAtRoute('/login');

    const emailInput = screen.getByLabelText(/Institutional email/i);
    const passwordInput = screen.getByLabelText(/^Password/i, {
      selector: 'input',
    });
    expect(emailInput).toHaveAttribute('autocomplete', 'username');
    expect(passwordInput).toHaveAttribute('type', 'password');
    expect(passwordInput).toHaveAttribute('autocomplete', 'current-password');

    await user.click(screen.getByRole('button', { name: /Show password/i }));
    expect(passwordInput).toHaveAttribute('type', 'text');
  });

  it('renders /chat empty scaffold when no thread id is selected', async () => {
    renderAtRoute('/chat');
    const main = screen.getByRole('main');
    expect(
      within(main).getByRole('heading', { name: /College Policy Assistant/i }),
    ).toBeInTheDocument();
    expect(
      await within(main).findByText(
        /Medical condonation threshold for lab courses/i,
      ),
    ).toBeInTheDocument();
  });
});
