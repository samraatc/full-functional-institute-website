import { test, expect } from '@playwright/test';
import { adminLogin } from '../helpers.js';

test.describe('Admin — Course Management', () => {

  test.beforeEach(async ({ page }) => {
    await adminLogin(page);
    await page.goto('/courses');
  });

  test('courses page loads with table', async ({ page }) => {
    await expect(page.locator('h2:has-text("Courses")')).toBeVisible();
    await expect(page.locator('table, .ant-table')).toBeVisible();
    await expect(page.locator('button:has-text("Add Course")')).toBeVisible();
  });

  test('add course modal opens', async ({ page }) => {
    await page.click('button:has-text("Add Course")');
    await expect(page.locator('.ant-modal-title')).toContainText('Add Course');
    await expect(page.locator('input[id*="title"]')).toBeVisible();
  });

  test('add course form validation', async ({ page }) => {
    await page.click('button:has-text("Add Course")');
    // Click Save without filling
    await page.click('.ant-modal-footer button:has-text("Save")');
    await expect(page.locator('.ant-form-item-explain-error').first()).toBeVisible();
  });

  test('create and verify new course', async ({ page }) => {
    const testSlug = `test-course-${Date.now()}`;
    await page.click('button:has-text("Add Course")');

    // Fill form
    await page.fill('input[id*="title"]',    'Test Course E2E');
    await page.fill('input[id*="slug"]',     testSlug);
    await page.fill('input[id*="code"]',     'TC01');
    await page.click('.ant-select-selector');  // category
    await page.click('.ant-select-item-option:has-text("Computer")');
    await page.fill('input[id*="duration"]',  '3 Months');
    await page.fill('input[id*="durationMonths"]', '3');
    await page.fill('input[id*="feesLumpsum"]',    '1500');

    await page.click('.ant-modal-footer button:has-text("Save")');
    // Wait for modal to close
    await expect(page.locator('.ant-modal')).not.toBeVisible({ timeout: 8000 });
    // Course appears in table
    await expect(page.locator(`td:has-text("Test Course E2E")`)).toBeVisible();
  });

  test('toggle course active status', async ({ page }) => {
    // Find first toggle switch in table
    const toggle = page.locator('.ant-switch').first();
    const wasChecked = await toggle.getAttribute('aria-checked');
    await toggle.click();
    await page.waitForTimeout(1000);
    const isNowChecked = await toggle.getAttribute('aria-checked');
    expect(isNowChecked).not.toBe(wasChecked);
    // Toggle back
    await toggle.click();
  });

  test('sidebar collapses and expands', async ({ page }) => {
    const sidebar = page.locator('aside');
    const collapseBtn = page.locator('aside button[aria-label*="collapse"], aside button[aria-label*="expand"]');
    await collapseBtn.click();
    await page.waitForTimeout(400);
    // Collapsed width ~64px
    const width = await sidebar.evaluate((el) => el.getBoundingClientRect().width);
    expect(width).toBeLessThan(100);
    // Expand again
    await collapseBtn.click();
    await page.waitForTimeout(400);
    const expandedWidth = await sidebar.evaluate((el) => el.getBoundingClientRect().width);
    expect(expandedWidth).toBeGreaterThan(200);
  });
});
