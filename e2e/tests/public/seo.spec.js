import { test, expect } from '@playwright/test';

/**
 * SEO checks — every public page must have:
 * - Unique <title>
 * - <meta name="description"> with content
 * - Canonical link (where applicable)
 * - OG tags
 */

const PUBLIC_PAGES = [
  { path: '/',           titleMatch: /DCC Infotech/i },
  { path: '/courses',    titleMatch: /Courses/i },
  { path: '/admission',  titleMatch: /Admission/i },
  { path: '/about',      titleMatch: /About/i },
  { path: '/contact',    titleMatch: /Contact/i },
  { path: '/placement',  titleMatch: /Placement/i },
  { path: '/gallery',    titleMatch: /Gallery/i },
  { path: '/franchise',  titleMatch: /Franchise/i },
  { path: '/blog',       titleMatch: /Blog/i },
  { path: '/careers',    titleMatch: /Career/i },
];

for (const { path, titleMatch } of PUBLIC_PAGES) {
  test(`${path} — has title, meta description, and OG tags`, async ({ page }) => {
    await page.goto(path);

    // Title
    await expect(page).toHaveTitle(titleMatch);

    // Meta description not empty
    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(desc?.length).toBeGreaterThan(20);

    // OG title
    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
    expect(ogTitle?.length).toBeGreaterThan(0);

    // OG image
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(ogImage).toMatch(/^https?:\/\//);
  });
}

test('sitemap.xml is accessible and valid', async ({ page }) => {
  const response = await page.request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toContain('<urlset');
  expect(body).toContain('dccinfotech.com');
});

test('robots.txt is accessible', async ({ page }) => {
  const response = await page.request.get('/robots.txt');
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toContain('Sitemap:');
  expect(body).toContain('Allow: /');
});
