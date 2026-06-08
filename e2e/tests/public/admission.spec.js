import { test, expect } from '@playwright/test';

/**
 * Admission form — 4-step flow
 *
 * Note: These tests require at least 1 course seeded in the DB.
 * Run `node server/scripts/seed.js` and add a course via admin first.
 */
test.describe('Admission Form', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/admission');
  });

  test('admission page loads correctly', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Apply for Admission');
    await expect(page).toHaveTitle(/Apply for Admission/i);
    // Step 1 indicator is active
    await expect(page.locator('text=Personal Info')).toBeVisible();
  });

  test('step 1 validates required fields', async ({ page }) => {
    // Click Next without filling anything
    await page.click('button:has-text("Next")');
    // Validation errors should appear
    await expect(page.locator('text=Name must be at least')).toBeVisible();
    await expect(page.locator('text=valid email')).toBeVisible();
  });

  test('step 1 accepts valid data and advances to step 2', async ({ page }) => {
    await page.fill('input[name="studentName"]', 'Riya Kumari');
    await page.fill('input[name="email"]',       'riya.test@example.com');
    await page.fill('input[name="phone"]',       '9876543210');
    await page.fill('input[type="date"]',        '2005-06-15');
    await page.fill('input[name="address"]',     'Ward No. 5, Jehanabad');
    await page.click('button:has-text("Next")');
    // Step 2 should be visible
    await expect(page.locator('text=Course Selection')).toBeVisible();
    await expect(page.locator('select[name="courseId"]')).toBeVisible();
  });

  test('step 2 validates course selection', async ({ page }) => {
    // Advance to step 2
    await page.fill('input[name="studentName"]', 'Test User');
    await page.fill('input[name="email"]',       'test@example.com');
    await page.fill('input[name="phone"]',       '9876543210');
    await page.fill('input[type="date"]',        '2003-01-01');
    await page.fill('input[name="address"]',     'Test Address');
    await page.click('button:has-text("Next")');
    // Click Next on step 2 without selecting course
    await page.click('button:has-text("Next")');
    await expect(page.locator('text=select a course')).toBeVisible();
  });

  test('back button returns to previous step', async ({ page }) => {
    await page.fill('input[name="studentName"]', 'Test User');
    await page.fill('input[name="email"]',       'test@example.com');
    await page.fill('input[name="phone"]',       '9876543210');
    await page.fill('input[type="date"]',        '2003-01-01');
    await page.fill('input[name="address"]',     'Test Address');
    await page.click('button:has-text("Next")');
    await expect(page.locator('text=Course Selection')).toBeVisible();
    // Click Back
    await page.click('button:has-text("Back")');
    await expect(page.locator('input[name="studentName"]')).toBeVisible();
  });

  test('admission page has correct meta for SEO', async ({ page }) => {
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', /\/admission$/);
  });
});
