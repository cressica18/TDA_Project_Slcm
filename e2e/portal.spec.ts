import { expect, test } from '@playwright/test';

test.describe('Meridian SLCM Phase 2 Browser Verification', () => {
  test('completes login flow with error handling and redirect to /dashboard', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(`${msg.text()} (${msg.location().url})`);
      }
    });

    await page.goto('/login');
    await expect(
      page.getByRole('heading', { name: /Sign in to Meridian/i }),
    ).toBeVisible();

    const passwordInput = page.getByLabel(/^Password/i, { exact: false });
    await passwordInput.fill('wrongpass');
    await page.getByRole('button', { name: /^Sign in$/i }).click();

    await expect(
      page.getByText(/Invalid institutional email or password/i),
    ).toBeVisible();

    await page.getByRole('button', { name: /Fill demo/i }).click();
    await page.getByRole('button', { name: /^Sign in$/i }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    const main = page.getByRole('main');
    await expect(main.getByText(/Seeded Demo Data/i)).toBeVisible();
    await expect(main.getByText(/Aarav Kulkarni/i)).toBeVisible();
    await expect(main.getByText('Semester 5', { exact: true })).toBeVisible();
    expect(consoleErrors).toEqual([]);
  });

  test('renders conflicting citations, verifies source URL, and supports chat send + error retry', async ({
    page,
  }) => {
    await page.goto('/chat/conv-makeup-exam');
    const main = page.getByRole('main');
    await expect(
      main.getByText(/Conflicting rules detected across active policy documents/i),
    ).toBeVisible();
    await expect(main.getByRole('link', { name: /Open source/i })).toHaveCount(2);

    const sourceResp = await page.request.get('/policies/POL-ACD-104.html');
    expect(sourceResp.status()).toBe(200);

    const composer = main.getByLabel(/Ask a college policy question/i);
    await composer.fill('simulate error');
    await composer.press('Enter');

    await expect(main.getByText(/Failed to send inquiry/i)).toBeVisible();
    await expect(main.getByRole('button', { name: /Retry/i })).toBeVisible();

    await composer.fill('What CGPA is required for Merit-cum-Means scholarship?');
    await composer.press('Enter');

    await expect(main.getByText(/7\.00 or higher/i).first()).toBeVisible({
      timeout: 5000,
    });
    await expect(main.getByText(/POL-FIN-088/i).first()).toBeVisible();
  });

  test('displays responsive mobile layout without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/dashboard');
    await expect(
      page.getByRole('main').getByText(/Aarav Kulkarni/i),
    ).toBeVisible();

    const overflowDashboard = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflowDashboard).toBe(false);

    await page.goto('/chat/conv-attendance-medical');
    await expect(
      page.getByRole('main').getByText(/POL-ACD-104/i).first(),
    ).toBeVisible();

    const overflowChat = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflowChat).toBe(false);
  });
});
