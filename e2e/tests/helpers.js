/**
 * Shared test helpers and fixtures for DCC Infotech E2E tests.
 */

export const ADMIN_EMAIL    = 'admin@dccinfotech.com';
export const ADMIN_PASSWORD = 'TempPass@123';

export const API_BASE = process.env.API_BASE || 'http://localhost:5000/api';
export const PUBLIC_BASE = process.env.VITE_BASE_URL || 'http://localhost:5173';
export const ADMIN_BASE  = process.env.ADMIN_BASE_URL || 'http://localhost:5174';

/** Log in to the admin panel and store auth state. */
export async function adminLogin(page) {
  await page.goto(`${ADMIN_BASE}/login`);
  await page.fill('input[type="email"]',    ADMIN_EMAIL);
  await page.fill('input[type="password"]', ADMIN_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard');
}

/** Wait for a toast notification containing the given text. */
export async function waitForToast(page, text) {
  await page.waitForSelector(`.Toastify__toast:has-text("${text}")`, { timeout: 8000 });
}

/** Fill a form field by its label text. */
export async function fillByLabel(page, label, value) {
  await page.getByLabel(label, { exact: false }).fill(value);
}

/** Get the API health status. */
export async function apiHealthCheck() {
  const res = await fetch(`${API_BASE}/health`);
  const json = await res.json();
  return json;
}
