import { expect, test } from '@playwright/test';

test.describe('Meridian SLCM Phase 1 Smoke Navigation', () => {
  test('navigates across all five scaffolded routes', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(
      page.getByRole('heading', { name: /Academic Overview/i }),
    ).toBeVisible();

    await page.getByRole('link', { name: /Policy Assistant/i }).first().click();
    await expect(page).toHaveURL(/\/chat$/);
    await expect(
      page.getByRole('heading', { name: /College Policy Assistant/i }),
    ).toBeVisible();

    await page
      .getByRole('link', { name: /Medical condonation threshold/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/chat\/conv-attendance-medical$/);
    await expect(page.getByText(/POL-ACD-104/)).toBeVisible();

    await page.getByRole('link', { name: /Policy Documents/i }).first().click();
    await expect(page).toHaveURL(/\/admin\/documents$/);
    await expect(
      page.getByRole('heading', { name: /College Policy Documents/i }),
    ).toBeVisible();

    await page.goto('/login');
    await expect(
      page.getByRole('heading', { name: /Sign in to Meridian/i }),
    ).toBeVisible();
  });
});

