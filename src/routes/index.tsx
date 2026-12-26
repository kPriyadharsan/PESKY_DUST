import type { RouteObject } from 'react-router';
import { RoutePlaceholder } from './RoutePlaceholder.tsx';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: (
      <RoutePlaceholder
        code="01"
        routeLabel="Home"
        title="PESKY DUST"
        summary="Foundation route ready for the mineral-linen horizon intro and interactive product showcase."
      />
    ),
  },
  {
    path: '/shop',
    element: (
      <RoutePlaceholder
        code="02"
        routeLabel="Collection"
        title="Collection"
        summary="Foundation route ready for the 3-category, 8-family, 12-SKU showcase stage."
      />
    ),
  },
  {
    path: '/shop/:slug',
    element: (
      <RoutePlaceholder
        code="03"
        routeLabel="Product Detail"
        title="Product Detail"
        summary="Foundation route ready for deep-linked variant detail views and demo bag actions."
        polarity="light"
      />
    ),
  },
  {
    path: '/about',
    element: (
      <RoutePlaceholder
        code="04"
        routeLabel="Material Archive"
        title="Material Archive"
        summary="Foundation route ready for scroll-friendly architectural specimen plates."
      />
    ),
  },
  {
    path: '/lab',
    element: (
      <RoutePlaceholder
        code="05"
        routeLabel="Studio Lab"
        title="Studio Lab"
        summary="Foundation route ready for client-side interactive material and acoustic experiments."
      />
    ),
  },
  {
    path: '/films',
    element: (
      <RoutePlaceholder
        code="06"
        routeLabel="Motion Archive"
        title="Motion Archive"
        summary="Foundation route ready for captioned visual essays and slide-reel playback."
      />
    ),
  },
  {
    path: '/contact',
    element: (
      <RoutePlaceholder
        code="07"
        routeLabel="Studio Desk"
        title="Studio Desk"
        summary="Foundation route ready for the demo-only inquiry form and fictional brand notice."
      />
    ),
  },
  {
    path: '*',
    element: (
      <RoutePlaceholder
        code="404"
        routeLabel="Not Found"
        title="Page Not Found"
        summary="The requested route does not exist in this PESKY DUST storefront foundation."
        isNotFound
      />
    ),
  },
];
