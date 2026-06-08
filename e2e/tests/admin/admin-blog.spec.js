import { test, expect } from '@playwright/test';
import { adminLogin } from '../helpers.js';

test.describe('Admin — Blog Management', () => {

  test.beforeEach(async ({ page }) => {
    await adminLogin(page);
    await page.goto('/blogs');
  });

  test('blog list page loads', async ({ page }) => {
    await expect(page.locator('h2:has-text("Blog")')).toBeVisible();
    await expect(page.locator('button:has-text("New Post")')).toBeVisible();
  });

  test('new post editor navigates correctly', async ({ page }) => {
    await page.click('button:has-text("New Post")');
    await expect(page).toHaveURL(/\/blogs\/new/);
    // Editor components visible
    await expect(page.locator('input[placeholder*="Post title"]')).toBeVisible();
    await expect(page.locator('input[placeholder*="slug"]')).toBeVisible();
    await expect(page.locator('.ql-editor')).toBeVisible();
  });

  test('slug auto-generates from title', async ({ page }) => {
    await page.click('button:has-text("New Post")');
    await page.fill('input[placeholder*="Post title"]', 'How to Create Folders in Windows');
    // Slug should auto-populate
    await page.waitForTimeout(300);
    const slug = await page.locator('input[placeholder*="slug"]').inputValue();
    expect(slug).toMatch(/how-to-create-folders/i);
  });

  test('save draft creates post without publishing', async ({ page }) => {
    await page.click('button:has-text("New Post")');
    const title = `E2E Draft Post ${Date.now()}`;
    await page.fill('input[placeholder*="Post title"]', title);
    await page.fill('input[placeholder*="post-url-slug"]', `e2e-draft-${Date.now()}`);
    await page.fill('input[id*="category"]', 'tips');
    // Add content to Quill
    await page.click('.ql-editor');
    await page.keyboard.type('This is a test blog post content from Playwright.');
    await page.click('button:has-text("Save Draft")');
    await expect(
      page.locator('.Toastify__toast').filter({ hasText: /created|updated/i })
    ).toBeVisible({ timeout: 8000 });
  });

  test('settings page is accessible to superadmin', async ({ page }) => {
    await page.goto('/settings');
    await expect(page.locator('h2:has-text("Settings")')).toBeVisible();
    await expect(page.locator('.ant-tabs')).toBeVisible();
  });
});
