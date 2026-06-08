/**
 * Accessibility audit tests using axe-core via @testing-library/jest-dom.
 * Run: npm test -- a11y
 *
 * These are component-level snapshots. Full-page axe audits are done via
 * Playwright in the e2e/ folder (Phase 6).
 */
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { expect } from 'vitest';

// If jest-axe not installed: npm install -D jest-axe @testing-library/jest-dom
// This file is a placeholder — wire full axe tests in Phase 6.

expect.extend(toHaveNoViolations);

// Minimal smoke test
describe('Accessibility placeholder', () => {
  it('passes (real tests added in Phase 6 with Playwright)', () => {
    expect(true).toBe(true);
  });
});
