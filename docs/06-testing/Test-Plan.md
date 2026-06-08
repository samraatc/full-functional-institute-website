# Test Plan
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Testing Strategy

| Layer | Tool | Scope | Coverage Target |
|-------|------|-------|----------------|
| Unit — utilities | Vitest | Pure functions, helpers | 90%+ |
| Unit — React components | RTL + Vitest | UI components in isolation | 70%+ |
| Integration — API | Supertest + Vitest | All API routes | 100% of routes |
| E2E — happy paths | Playwright | 5 critical user journeys | 100% |
| Accessibility | axe-core via Playwright | Every page | 0 critical violations |
| Performance | Lighthouse CI | Home, Courses, Contact | PageSpeed ≥ 80 mobile |
| Visual regression | Percy (optional) | Key page layouts | 0 regressions |
| Security | npm audit + OWASP ZAP | Dependencies + API | 0 HIGH+ vulns |

---

## 2. Test Environments

| Environment | URL | Purpose | DB |
|-------------|-----|---------|-----|
| Local dev | localhost:5173 | Feature development | local MongoDB |
| CI | GitHub Actions | Automated test run | in-memory mongo |
| Staging | staging.dccinfotech.com | Manual QA + UAT | Atlas M0 test cluster |
| Production | www.dccinfotech.com | Smoke test after deploy | Atlas M10 |

---

## 3. Unit Tests

### 3.1 Backend Utilities (Vitest)
```js
// server/src/utils/__tests__/apiResponse.test.js
import { describe, it, expect } from 'vitest';
import { successResponse, errorResponse } from '../apiResponse';

describe('apiResponse', () => {
  it('returns correct success shape', () => {
    const res = successResponse('ok', { id: 1 });
    expect(res.success).toBe(true);
    expect(res.data).toEqual({ id: 1 });
  });
  it('returns correct error shape', () => {
    const res = errorResponse('fail', [{ field:'email', message:'required' }]);
    expect(res.success).toBe(false);
    expect(res.errors).toHaveLength(1);
  });
});
```

### 3.2 Frontend Component (React Testing Library)
```jsx
// client/src/components/__tests__/CourseCard.test.jsx
import { render, screen } from '@testing-library/react';
import { CourseCard } from '../course/CourseCard';

const mockCourse = {
  _id: '1', title: 'DCA', slug: 'dca', code: 'LT01',
  duration: '6 Months', fees: { lumpsum: 2000 }, category: 'computer',
};

it('renders course title and duration', () => {
  render(<CourseCard course={mockCourse} />);
  expect(screen.getByText('DCA')).toBeInTheDocument();
  expect(screen.getByText('6 Months')).toBeInTheDocument();
});

it('has accessible role="article"', () => {
  render(<CourseCard course={mockCourse} />);
  expect(screen.getByRole('article')).toBeInTheDocument();
});
```

---

## 4. Integration Tests (API)

```js
// server/src/__tests__/courses.test.js
import request from 'supertest';
import app from '../app';
import mongoose from 'mongoose';
import Course from '../models/Course.model';

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST);
  await Course.create({ title:'DCA', slug:'dca', code:'LT01', category:'computer',
    duration:'6 Months', durationMonths:6, fees:{lumpsum:2000} });
});
afterAll(async () => { await mongoose.connection.dropDatabase(); await mongoose.disconnect(); });

describe('GET /api/courses', () => {
  it('returns 200 with courses array', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
  it('filters by category=computer', async () => {
    const res = await request(app).get('/api/courses?category=computer');
    expect(res.body.data.every(c => c.category === 'computer')).toBe(true);
  });
});

describe('POST /api/admissions', () => {
  it('rejects missing email with 400', async () => {
    const res = await request(app).post('/api/admissions')
      .send({ studentName:'Test', phone:'9876543210', courseId: new mongoose.Types.ObjectId() });
    expect(res.status).toBe(400);
    expect(res.body.errors.some(e => e.field === 'email')).toBe(true);
  });
});
```

---

## 5. E2E Tests (Playwright)

### 5.1 Critical Paths
```js
// e2e/admission.spec.js
test('Student can submit admission form', async ({ page }) => {
  await page.goto('/admission');
  await page.fill('[name="studentName"]', 'Test Student');
  await page.fill('[name="email"]', 'test@example.com');
  await page.fill('[name="phone"]', '9876543210');
  await page.click('button:has-text("Next")');
  // Step 2 — Course selection
  await page.click('[data-testid="course-dca"]');
  await page.click('button:has-text("Next")');
  // Step 3 — Skip documents
  await page.click('button:has-text("Next")');
  // Step 4 — Submit
  await page.click('button:has-text("Submit Admission")');
  await expect(page.locator('[data-testid="success-reg-no"]')).toBeVisible();
  await expect(page.locator('[data-testid="success-reg-no"]')).toContainText('DCC-');
});

// e2e/certificate-verify.spec.js
test('Certificate verification shows valid result', async ({ page }) => {
  await page.goto('/certificate/verify');
  await page.fill('[name="certNo"]', 'DCC-CERT-2025-0001');
  await page.click('button:has-text("Verify")');
  await expect(page.locator('[data-testid="cert-valid-badge"]')).toBeVisible();
  await expect(page.locator('[data-testid="cert-valid-badge"]')).toContainText('Valid');
});
```

### 5.2 Admin Login
```js
// e2e/admin-login.spec.js
test('Admin can log in and see dashboard', async ({ page }) => {
  await page.goto('https://admin.dccinfotech.com/login');
  await page.fill('[name="email"]', 'admin@dccinfotech.com');
  await page.fill('[name="password"]', process.env.TEST_ADMIN_PASS);
  await page.click('button:has-text("Login")');
  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.locator('h1')).toContainText('Dashboard');
});
```

---

## 6. Accessibility Testing
```js
// e2e/accessibility.spec.js
import AxeBuilder from '@axe-core/playwright';

const pages = ['/', '/courses', '/admission', '/contact', '/blog'];

for (const path of pages) {
  test(`No critical a11y violations: ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a','wcag2aa'])
      .analyze();
    expect(results.violations.filter(v => v.impact === 'critical')).toHaveLength(0);
  });
}
```

---

## 7. Performance Testing (Lighthouse CI)
```yaml
# .github/workflows/lighthouse.yml
- name: Run Lighthouse CI
  run: |
    npm install -g @lhci/cli
    lhci autorun
  env:
    LHCI_GITHUB_APP_TOKEN: ${{ secrets.LHCI_TOKEN }}

# lighthouserc.js
module.exports = {
  ci: {
    collect: { url: ['https://www.dccinfotech.com', 'https://www.dccinfotech.com/courses'] },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.8 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:seo': ['warn', { minScore: 0.9 }],
      },
    },
  },
};
```

---

## 8. Test Data Management

```js
// server/scripts/test-seed.js
// Creates predictable test data for E2E tests
await Course.create([
  { title:'DCA', slug:'dca', code:'LT01', category:'computer', duration:'6 Months', durationMonths:6, fees:{lumpsum:2000}, isActive:true },
]);
await Certificate.create([
  { certNo:'DCC-CERT-TEST-0001', studentName:'Test Student', courseName:'DCA', isValid:true, issueDate: new Date() },
]);
```
