import { test, expect } from '@playwright/test';
import { adminLogin } from '../helpers.js';

test.describe('Admin — Admission Management', () => {

  test.beforeEach(async ({ page }) => {
    await adminLogin(page);
    await page.goto('/admissions');
  });

  test('admissions page loads', async ({ page }) => {
    await expect(page.locator('h2:has-text("Admissions")')).toBeVisible();
    await expect(page.locator('table, .ant-table')).toBeVisible();
  });

  test('status filter dropdown works', async ({ page }) => {
    // Open status filter
    await page.click('.ant-select-selector:has-text("All statuses"), .ant-select-selector >> nth=0');
    await page.click('.ant-select-item-option:has-text("pending")');
    await page.waitForTimeout(800);
    // Table should re-render without error
    await expect(page.locator('table')).toBeVisible();
  });

  test('search input filters results', async ({ page }) => {
    await page.fill('input[placeholder*="Search name"]', 'Test');
    await page.waitForTimeout(500);
    await expect(page.locator('table')).toBeVisible();
  });

  test('detail modal opens on eye button click', async ({ page }) => {
    const eyeBtn = page.locator('button[aria-label="View"], .lucide-eye').first();
    const count = await eyeBtn.count();
    if (count > 0) {
      await eyeBtn.click();
      await expect(page.locator('.ant-modal')).toBeVisible();
      await expect(page.locator('.ant-descriptions')).toBeVisible();
      await page.keyboard.press('Escape');
    } else {
      test.skip(); // No admissions yet
    }
  });
});
