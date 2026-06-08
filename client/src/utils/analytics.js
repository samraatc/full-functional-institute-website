/**
 * Google Analytics 4 — single module for all tracking.
 * Only fires in production (VITE_GA4_MEASUREMENT_ID must be set).
 *
 * Usage:
 *   import { trackEvent } from '../utils/analytics';
 *   trackEvent('Admission', 'form_submitted', 'success');
 */
import ReactGA from 'react-ga4';

const GA_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID;
const isProd = import.meta.env.PROD;

let initialised = false;

/** Call once on app mount. */
export const initGA = () => {
  if (!GA_ID || !isProd || initialised) return;
  ReactGA.initialize(GA_ID);
  initialised = true;
};

/**
 * Track a page view. Call on every route change.
 * @param {string} path  e.g. '/courses/dca'
 */
export const trackPageView = (path) => {
  if (!GA_ID || !isProd) return;
  ReactGA.send({ hitType: 'pageview', page: path });
};

/**
 * Track a custom event.
 * @param {string} category  e.g. 'Admission'
 * @param {string} action    e.g. 'form_submitted'
 * @param {string} [label]   e.g. 'success'
 */
export const trackEvent = (category, action, label) => {
  if (!GA_ID || !isProd) return;
  ReactGA.event({ category, action, ...(label && { label }) });
};
