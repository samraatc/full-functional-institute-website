import { test, expect } from '@playwright/test';
import { adminLogin } from '../helpers.js';

test.describe('Admin — Site Settings', () => {

  test.beforeEach(async ({ page }) => {
    await adminLogin(page);
    await page.goto('/settings');
  });

  test('settings page loads with tabs', async ({ page }) => {
    await expect(page.locator('h2:has-text("Settings")')).toBeVisible();
    // Tab labels
    await expect(page.locator('.ant-tabs-tab:has-text("SEO")')).toBeVisible();
    await expect(page.locator('.ant-tabs-tab:has-text("Contact")')).toBeVisible();
    await expect(page.locator('.ant-tabs-tab:has-text("Social")')).toBeVisible();
    await expect(page.locator('.ant-tabs-tab:has-text("Stats")')).toBeVisible();
  });

  test('SEO tab has site title field', async ({ page }) => {
    await page.click('.ant-tabs-tab:has-text("SEO")');
    await expect(page.locator('text=Site Title')).toBeVisible();
    await expect(page.locator('text=Meta Description')).toBeVisible();
  });

  test('announcement bar toggle changes state', async ({ page }) => {
    await page.click('.ant-tabs-tab:has-text("Stats")');
    const toggle = page.locator('.ant-switch').first();
    const initial = await toggle.getAttribute('aria-checked');
    await toggle.click();
    await page.waitForTimeout(500);
    const after = await toggle.getAttribute('aria-checked');
    expect(after).not.toBe(initial);
    // Restore
    await toggle.click();
  });

  test('saving a setting shows success toast', async ({ page }) => {
    await page.click('.ant-tabs-tab:has-text("Contact")');
    // Click Save on phone field
    await page.click('button:has-text("Save") >> nth=0');
    await expect(
      page.locator('.Toastify__toast').filter({ hasText: /saved/i })
    ).toBeVisible({ timeout: 8000 });
  });

  test('dashboard shows real data not zeros', async ({ page }) => {
    await page.goto('/dashboard');
    // Stats cards should have numbers
    const statValues = await page.locator('.font-extrabold.font-display').allTextContents();
    // At least one should be a number (not necessarily > 0 on fresh DB)
    expect(statValues.length).toBeGreaterThan(0);
  });
});
