export const SITE_URL = 'https://travora.anythingventures.in';

export interface SitemapRouteEntry {
  path: string;
  changeFrequency: 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

export const PUBLIC_SEO_ROUTES: SitemapRouteEntry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/fleet-management-software', changeFrequency: 'monthly', priority: 0.9 },

  // Features hub + 9 children
  { path: '/features', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/features/fleet-overview-live-map', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/features/vehicle-management', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/features/driver-management', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/features/driver-mobile-app', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/features/trip-scheduling-dispatch', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/features/customer-management', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/features/fuel-running-costs', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/features/maintenance-tracking', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/features/reports-csv-exports', changeFrequency: 'monthly', priority: 0.8 },

  // Solutions hub + 4 children
  { path: '/solutions', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/solutions/tour-operators', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/solutions/charter-bus-companies', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/solutions/chauffeur-services', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/solutions/corporate-transport', changeFrequency: 'monthly', priority: 0.8 },

  // Compare hub + 9 children
  { path: '/compare', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/compare/travora-vs-spreadsheets', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/compare/travora-vs-loconav', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/compare/travora-vs-trackobit', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/compare/travora-vs-fleetio', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/compare/travora-vs-wialon', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/compare/travora-vs-samsara', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/compare/travora-vs-geotab', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/compare/travora-vs-rezdy', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/compare/travora-vs-bokun', changeFrequency: 'monthly', priority: 0.65 },

  // Alternatives hub + 3 children
  { path: '/alternatives', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/alternatives/loconav-alternatives', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/alternatives/samsara-alternatives', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/alternatives/rezdy-alternatives', changeFrequency: 'monthly', priority: 0.65 },

  // Trust, conversion, support & docs
  { path: '/pricing', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/book-demo', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/docs', changeFrequency: 'weekly', priority: 0.8 },

  // Resources hub + 3 tools
  { path: '/resources', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/resources/trip-cost-calculator', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/resources/vehicle-maintenance-checklist', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/resources/driver-assignment-sheet', changeFrequency: 'monthly', priority: 0.8 },

  // Legal
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.4 },
];
