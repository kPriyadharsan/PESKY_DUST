export const BRAND = {
  name: 'PESKY DUST',
  tagline: 'Objects of quiet utility.',
  emailPlaceholder: 'hello@peskydust.example',
  handlePlaceholder: '@peskydust.objects',
  demoNotice:
    'Fictional accessories storefront demo created as a standalone portfolio project. No real orders, payments, or personal data collection.',
} as const;

export interface RouteDefinition {
  path: string;
  label: string;
  code: string;
  summary: string;
}

export const FOUNDATION_ROUTES: readonly RouteDefinition[] = [
  {
    path: '/',
    label: 'Home',
    code: '01',
    summary: 'Foundation placeholder for the introductory horizon and product showcase.',
  },
  {
    path: '/shop',
    label: 'Collection',
    code: '02',
    summary: 'Foundation placeholder for the 8-family / 12-SKU interactive showcase.',
  },
  {
    path: '/shop/:slug',
    label: 'Product Detail',
    code: '03',
    summary: 'Foundation placeholder for variant-driven product detail views.',
  },
  {
    path: '/about',
    label: 'Material Archive',
    code: '04',
    summary: 'Foundation placeholder for editorial specimen plates.',
  },
  {
    path: '/lab',
    label: 'Studio Lab',
    code: '05',
    summary: 'Foundation placeholder for interactive browser-native instruments.',
  },
  {
    path: '/films',
    label: 'Motion Archive',
    code: '06',
    summary: 'Foundation placeholder for visual essays and slide sequences.',
  },
  {
    path: '/contact',
    label: 'Studio Desk',
    code: '07',
    summary: 'Foundation placeholder for the demo inquiry desk and project notice.',
  },
];
