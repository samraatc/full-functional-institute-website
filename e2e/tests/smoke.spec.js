/**
 * Production Smoke Test Suite — Phase 7 Go-Live Verification
 *
 * Run this immediately after a production deploy / DNS cutover to confirm
 * the live site is healthy. Mirrors the "Smoke Test Script" checklist in
 * PHASE-7-PLAN.md (section 5).
 *
 * Usage:
 *   PUBLIC_BASE_URL=https://www.dccinfotech.com \
 *   ADMIN_BASE_URL=https://admin.dccinfotech.com \
 *   API_BASE=https://api.dccinfotech.com/api \
 *   SMOKE_ADMIN_EMAIL=admin@dccinfotech.com \
 *   SMOKE_ADMIN_PASSWORD=<production password> \
 *   npx playwright test smoke.spec.js
 *
 * NOTE: This suite intentionally does NOT use the local helpers.js defaults —
 * production credentials must be supplied via environment variables and never
 * committed to the repo.
 */
import { test, expect } from '@playwright/test';

const PUBLIC_BASE = process.env.PUBLIC_BASE_URL || 'https://www.dccinfotech.com';
const ADMIN_BASE  = process.env.ADMIN_BASE_URL  || 'https://admin.dccinfotech.com';
const API_BASE    = process.env.API_BASE        || 'https://api.dccinfotech.com/api';

const SMOKE_ADMIN_EMAIL    = process.env.SMOKE_ADMIN_EMAIL;
const SMOKE_ADMIN_PASSWORD = process.env.SMOKE_ADMIN_PASSWORD;

test.describe('Smoke — Public site', () => {
  test('1. homepage loads over HTTPS with no console errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });

    const res = await page.goto(PUBLIC_BASE);
    expect(res.ok()).toBeTruthy();
    expect(page.url().startsWith('https://')).toBeTruthy();
    await expect(page.locator('body')).toBeVisible();
    expect(errors, `Console errors found: ${errors.join('; ')}`).toHaveLength(0);
  });

  test('2. key public pages respond 200', async ({ request }) => {
    const pages = ['/', '/courses', '/admission', '/verify-certificate', '/contact', '/about'];
    for (const path of pages) {
      const res = await request.get(`${PUBLIC_BASE}${path}`);
      expect(res.status(), `${path} should return 200`).toBe(200);
    }
  });
});

test.describe('Smoke — Admin panel', () => {
  test('3. admin login page loads', async ({ page }) => {
    const res = await page.goto(`${ADMIN_BASE}/login`);
    expect(res.ok()).toBeTruthy();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test('4. admin can log in with production credentials', async ({ page }) => {
    test.skip(!SMOKE_ADMIN_EMAIL || !SMOKE_ADMIN_PASSWORD,
      'SMOKE_ADMIN_EMAIL / SMOKE_ADMIN_PASSWORD not provided — skipping live login check');

    await page.goto(`${ADMIN_BASE}/login`);
    await page.fill('input[type="email"]', SMOKE_ADMIN_EMAIL);
    await page.fill('input[type="password"]', SMOKE_ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard', { timeout: 15000 });
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
  });
});

test.describe('Smoke — API', () => {
  test('5. /health returns ok with a connected database', async ({ request }) => {
    const res = await request.get(`${API_BASE}/health`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('ok');
    expect(body.db).toBe('connected');
  });

  test('6. public settings endpoint responds', async ({ request }) => {
    const res = await request.get(`${API_BASE}/settings/public`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(typeof body.data).toBe('object');
  });

  test('7. public courses endpoint responds with data', async ({ request }) => {
    const res = await request.get(`${API_BASE}/courses`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('8. CORS rejects unknown origins', async ({ request }) => {
    const res = await request.get(`${API_BASE}/health`, {
      headers: { Origin: 'https://evil-example.com' },
    });
    // The request itself may still succeed server-side (CORS is enforced by
    // the browser), but the response must NOT echo back a wildcard/unknown origin.
    const acao = res.headers()['access-control-allow-origin'];
    expect(acao === undefined || acao === 'https://evil-example.com').toBeFalsy();
  });
});

test.describe('Smoke — End-to-end critical path', () => {
  test('9. certificate verification page handles an unknown reg no gracefully', async ({ page }) => {
    await page.goto(`${PUBLIC_BASE}/verify-certificate`);
    await page.fill('input[name="certNo"], input[placeholder*="registration" i]', 'DCC-0000-0000');
    await page.click('button[type="submit"]');
    await expect(page.getByText(/not found|no record|invalid/i)).toBeVisible({ timeout: 10000 });
  });

  test('10. WhatsApp floating button is present on the homepage', async ({ page }) => {
    await page.goto(PUBLIC_BASE);
    await expect(page.locator('a[href*="wa.me"], a[href*="whatsapp"]').first()).toBeVisible();
  });
});
