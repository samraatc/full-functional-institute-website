import { test, expect } from '@playwright/test';

test.describe('Navigation & Layout', () => {

  test('home page loads with correct title and hero', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/DCC Infotech/);
    await expect(page.locator('h1')).toContainText(/Career|Computer|Bihar/i);
    // Background should be neumorphic (not white)
    const bg = await page.evaluate(() =>
      getComputedStyle(document.body).backgroundColor
    );
    expect(bg).not.toBe('rgb(255, 255, 255)');
  });

  test('header is sticky and changes on scroll', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('header');
    // Initially transparent (no shadow class)
    await expect(header).toBeVisible();
    // Scroll down 200px
    await page.evaluate(() => window.scrollTo(0, 200));
    await page.waitForTimeout(400);
    // After scroll, header should have backdrop blur
    const classes = await header.getAttribute('class');
    expect(classes).toMatch(/backdrop-blur|bg-white/);
  });

  test('WhatsApp CTA button is visible on all pages', async ({ page }) => {
    for (const path of ['/', '/courses', '/about', '/contact']) {
      await page.goto(path);
      const whatsapp = page.locator('a[aria-label="Chat on WhatsApp"]');
      await expect(whatsapp).toBeVisible();
      await expect(whatsapp).toHaveAttribute('href', /wa\.me/);
    }
  });

  test('404 page shows for unknown routes', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.locator('text=404')).toBeVisible();
    await expect(page.locator('text=Page Not Found')).toBeVisible();
    // "Go Home" link works
    await page.click('text=Go Home');
    await expect(page).toHaveURL('/');
  });

  test('skip-to-content link appears on keyboard focus', async ({ page }) => {
    await page.goto('/');
    // Tab once from URL bar → skip link should be focused and visible
    await page.keyboard.press('Tab');
    const skipLink = page.locator('a[href="#main-content"]');
    await expect(skipLink).toBeFocused();
    const isVisible = await skipLink.evaluate((el) => {
      const style = getComputedStyle(el);
      return style.position === 'fixed' || style.clip === 'auto';
    });
    expect(isVisible).toBeTruthy();
  });

  test.describe('Mobile drawer', () => {
    test.use({ viewport: { width: 375, height: 812 } });

    test('hamburger opens mobile drawer', async ({ page }) => {
      await page.goto('/');
      const hamburger = page.locator('button[aria-label="Open navigation menu"]');
      await expect(hamburger).toBeVisible();
      await hamburger.click();
      await expect(page.locator('[role="dialog"][aria-label="Navigation menu"]')).toBeVisible();
    });

    test('mobile drawer closes on backdrop click', async ({ page }) => {
      await page.goto('/');
      await page.click('button[aria-label="Open navigation menu"]');
      const drawer = page.locator('[role="dialog"]');
      await expect(drawer).toBeVisible();
      // Click backdrop (outside drawer)
      await page.mouse.click(350, 400);
      await expect(drawer).not.toBeVisible();
    });

    test('mobile drawer closes on ESC key', async ({ page }) => {
      await page.goto('/');
      await page.click('button[aria-label="Open navigation menu"]');
      await page.keyboard.press('Escape');
      await expect(page.locator('[role="dialog"]')).not.toBeVisible();
    });

    test('no horizontal scroll on mobile', async ({ page }) => {
      for (const path of ['/', '/courses', '/admission', '/contact']) {
        await page.goto(path);
        const overflow = await page.evaluate(() =>
          document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        expect(overflow, `Horizontal scroll on ${path}`).toBeFalsy();
      }
    });
  });
});
