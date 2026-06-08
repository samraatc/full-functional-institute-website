module.exports = {
  ci: {
    collect: {
      url: [
        'http://localhost:4173/',
        'http://localhost:4173/courses',
        'http://localhost:4173/admission',
        'http://localhost:4173/about',
        'http://localhost:4173/contact',
      ],
      startServerCommand: 'npm run preview',
      startServerReadyPattern: 'Local',
      startServerReadyTimeout: 30000,
      numberOfRuns: 1,
    },
    assert: {
      assertions: {
        'categories:performance':    ['warn',  { minScore: 0.75 }],
        'categories:accessibility':  ['error', { minScore: 0.90 }],
        'categories:best-practices': ['warn',  { minScore: 0.90 }],
        'categories:seo':            ['warn',  { minScore: 0.90 }],
        // Core Web Vitals
        'first-contentful-paint':    ['warn',  { maxNumericValue: 3000 }],
        'largest-contentful-paint':  ['warn',  { maxNumericValue: 4000 }],
        'cumulative-layout-shift':   ['warn',  { maxNumericValue: 0.15 }],
        'total-blocking-time':       ['warn',  { maxNumericValue: 600  }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
