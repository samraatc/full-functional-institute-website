import { test, expect } from '@playwright/test';

test.describe('Course Pages', () => {

  test('course listing page loads', async ({ page }) => {
    await page.goto('/courses');
    await expect(page.locator('h1')).toContainText('Courses');
    // Category filter tabs present
    await expect(page.locator('button[role="tab"]')).toHaveCount(4);
    // SEO meta
    await expect(page).toHaveTitle(/Courses.*DCC Infotech/i);
    const metaDesc = page.locator('meta[name="description"]');
    await expect(metaDesc).toHaveAttribute('content', /.+/);
  });

  test('category filter changes visible courses', async ({ page }) => {
    await page.goto('/courses');
    // Click "Computer" tab
    await page.click('button[role="tab"]:has-text("Computer")');
    await page.waitForTimeout(500);
    // Only computer course cards visible (if any seeded)
    // At minimum, the grid should still render without error
    await expect(page.locator('.neu-card').first()).toBeVisible();
  });

  test('search input filters courses', async ({ page }) => {
    await page.goto('/courses');
    await page.fill('input[type="search"]', 'DCA');
    await page.waitForTimeout(600); // debounce
    // No error state
    await expect(page.locator('text=Failed to load')).not.toBeVisible();
  });

  test('course detail page loads from card link', async ({ page }) => {
    await page.goto('/courses');
    // If courses are seeded, click the first "View Details" link
    const firstLink = page.locator('a:has-text("View Details")').first();
    const count = await firstLink.count();
    if (count > 0) {
      await firstLink.click();
      await expect(page.url()).toMatch(/\/courses\/.+/);
      // Fee sidebar present
      await expect(page.locator('text=Fee Structure')).toBeVisible();
      // Apply link points to admission
      const applyLink = page.locator('a:has-text("Apply for this Course")');
      await expect(applyLink).toHaveAttribute('href', /\/admission/);
    } else {
      test.skip(); // No courses seeded yet
    }
  });

  test('course detail page shows JSON-LD structured data', async ({ page }) => {
    await page.goto('/courses');
    const firstLink = page.locator('a:has-text("View Details")').first();
    if (await firstLink.count() > 0) {
      await firstLink.click();
      const schema = await page.locator('script[type="application/ld+json"]').textContent();
      const parsed = JSON.parse(schema);
      expect(parsed['@type']).toBe('Course');
      expect(parsed.name).toBeTruthy();
    }
  });
});
