import { test, expect } from '@playwright/test';
import { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_BASE } from '../helpers.js';

test.describe('Admin Authentication', () => {

  test('login page renders correctly', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('h1, p:has-text("Admin Panel")')).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('wrong credentials shows error toast', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]',    'wrong@test.com');
    await page.fill('input[type="password"]', 'wrongpassword');
    await page.click('button[type="submit"]');
    await expect(
      page.locator('.Toastify__toast').filter({ hasText: /invalid|failed|incorrect/i })
    ).toBeVisible({ timeout: 8000 });
    // Still on login page
    await expect(page).toHaveURL(/login/);
  });

  test('invalid email format shows validation error', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]',    'not-an-email');
    await page.fill('input[type="password"]', 'password');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=valid email')).toBeVisible();
  });

  test('correct credentials redirect to dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard', { timeout: 10000 });
    await expect(page.locator('h1, h2').filter({ hasText: /Dashboard/i })).toBeVisible();
  });

  test('protected route redirects unauthenticated user to login', async ({ page }) => {
    // Fresh page — no auth token
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/login/);
  });

  test('password show/hide toggle works', async ({ page }) => {
    await page.goto('/login');
    const pwInput = page.locator('input[type="password"]');
    const toggle  = page.locator('button[aria-label*="password"]');
    await expect(pwInput).toHaveAttribute('type', 'password');
    await toggle.click();
    await expect(page.locator('input[type="text"]')).toBeVisible();
    await toggle.click();
    await expect(pwInput).toHaveAttribute('type', 'password');
  });

  test('logout clears session and redirects to login', async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard');
    // Click logout in sidebar
    await page.click('button[aria-label="Logout"], a:has-text("Logout")');
    await expect(page).toHaveURL(/login/);
    // Can't access dashboard anymore
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/login/);
  });
});
