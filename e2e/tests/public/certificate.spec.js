import { test, expect } from '@playwright/test';

test.describe('Certificate Verification', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/certificate/verify');
  });

  test('certificate verify page loads', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Certificate Verification');
    await expect(page.locator('input[name="certNo"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('invalid certificate number shows not found', async ({ page }) => {
    await page.fill('input[name="certNo"]', 'DCC-CERT-9999-9999');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=not found')).toBeVisible({ timeout: 8000 });
  });

  test('empty cert number does not submit', async ({ page }) => {
    await page.click('button[type="submit"]');
    // No API call — field is required
    await expect(page.locator('text=not found')).not.toBeVisible();
  });

  test('URL param pre-fills the cert number', async ({ page }) => {
    await page.goto('/certificate/verify?cert=DCC-CERT-2025-0001');
    const input = page.locator('input[name="certNo"]');
    await expect(input).toHaveValue('DCC-CERT-2025-0001');
  });

  test('page is noindex for SEO', async ({ page }) => {
    // Verify page should not be indexed
    const robots = page.locator('meta[name="robots"]');
    const content = await robots.getAttribute('content');
    expect(content).toMatch(/noindex/);
  });
});
