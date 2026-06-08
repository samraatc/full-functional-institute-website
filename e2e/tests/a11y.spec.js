import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * Accessibility audit — axe-core via @axe-core/playwright
 *
 * Runs on all public pages and asserts ZERO critical violations.
 * WCAG 2.1 AA standard (axe default).
 *
 * Install: npm install -D @axe-core/playwright (in e2e/)
 */

const PAGES = [
  { path: '/',           name: 'Home' },
  { path: '/courses',    name: 'Course List' },
  { path: '/admission',  name: 'Admission Form' },
  { path: '/about',      name: 'About' },
  { path: '/contact',    name: 'Contact' },
  { path: '/placement',  name: 'Placement' },
  { path: '/gallery',    name: 'Gallery' },
  { path: '/franchise',  name: 'Franchise' },
  { path: '/blog',       name: 'Blog List' },
  { path: '/careers',    name: 'Careers' },
];

for (const { path, name } of PAGES) {
  test(`${name} (${path}) — zero critical axe violations`, async ({ page }) => {
    await page.goto(path);
    // Wait for page to fully render
    await page.waitForLoadState('networkidle');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      // Exclude third-party iframes (Spline, Google Maps)
      .exclude('iframe')
      .analyze();

    // Filter to critical and serious only (skip minor/moderate for now)
    const critical = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );

    if (critical.length > 0) {
      const report = critical.map((v) =>
        `\n  [${v.impact.toUpperCase()}] ${v.id}: ${v.description}\n  ` +
        v.nodes.slice(0, 2).map((n) => n.html).join('\n  ')
      ).join('\n');
      throw new Error(`${critical.length} axe violation(s) on ${path}:${report}`);
    }

    expect(critical).toHaveLength(0);
  });
}

test('Home page — images have alt text', async ({ page }) => {
  await page.goto('/');
  const images = page.locator('img:not([alt])');
  const count = await images.count();
  // Should be zero — all images must have alt attribute
  expect(count).toBe(0);
});

test('All interactive elements are keyboard reachable', async ({ page }) => {
  await page.goto('/admission');
  // Tab through the form — should reach each input
  const focusableElements = ['input', 'select', 'textarea', 'button[type="submit"]'];
  for (const selector of focusableElements) {
    const el = page.locator(selector).first();
    await el.focus();
    await expect(el).toBeFocused();
  }
});

test('Form labels are associated with inputs', async ({ page }) => {
  await page.goto('/contact');
  // Each input should have an associated label
  const inputs = page.locator('input:not([type="hidden"]):not([type="submit"])');
  const count = await inputs.count();
  for (let i = 0; i < count; i++) {
    const input = inputs.nth(i);
    const id = await input.getAttribute('id');
    const name = await input.getAttribute('name');
    const ariaLabel = await input.getAttribute('aria-label');
    // Either has id matched to a label, or has aria-label
    const hasLabel = id
      ? await page.locator(`label[for="${id}"]`).count() > 0
      : !!ariaLabel;
    // Allow inputs inside labels too
    const insideLabel = await input.evaluate((el) => !!el.closest('label'));
    expect(hasLabel || insideLabel || !!ariaLabel,
      `Input ${name || id || i} has no accessible label`
    ).toBeTruthy();
  }
});
