import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('contact page loads with form and info', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Contact');
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('textarea[name="message"]')).toBeVisible();
    // Contact info present
    await expect(page.locator('text=+91')).toBeVisible();
  });

  test('form validates required fields', async ({ page }) => {
    await page.click('button:has-text("Send Message")');
    await expect(page.locator('text=Name is required')).toBeVisible();
    await expect(page.locator('text=valid email')).toBeVisible();
  });

  test('form validates email format', async ({ page }) => {
    await page.fill('input[name="name"]', 'Sunil Kumar');
    await page.fill('input[name="email"]', 'not-an-email');
    await page.fill('textarea[name="message"]', 'Test message that is long enough');
    await page.click('button:has-text("Send Message")');
    await expect(page.locator('text=valid email')).toBeVisible();
  });

  test('form validates message minimum length', async ({ page }) => {
    await page.fill('input[name="name"]', 'Sunil Kumar');
    await page.fill('input[name="email"]', 'sunil@example.com');
    await page.fill('textarea[name="message"]', 'Short');
    await page.click('button:has-text("Send Message")');
    await expect(page.locator('text=at least 10 characters')).toBeVisible();
  });

  test('valid submission shows success toast', async ({ page }) => {
    await page.fill('input[name="name"]',    'Sunil Kumar');
    await page.fill('input[name="email"]',   'sunil.test@example.com');
    await page.fill('input[name="phone"]',   '9876543210');
    await page.fill('textarea[name="message"]', 'I want to know about the DCA course fees and duration.');
    await page.click('button:has-text("Send Message")');
    // Toast should appear
    await expect(
      page.locator('.Toastify__toast, [role="status"]').filter({ hasText: /thank you|back to you/i })
    ).toBeVisible({ timeout: 10000 });
    // Form should reset (name field empty again)
    await expect(page.locator('input[name="name"]')).toHaveValue('');
  });
});
