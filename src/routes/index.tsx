import { lazy, Suspense } from 'react';
import type { RouteObject } from 'react-router';
import { AppShell } from '../components/layout/AppShell.tsx';
import { ContactRoute } from './ContactRoute.tsx';
import { HomeRoute } from './HomeRoute.tsx';
import { NotFoundRoute } from './NotFoundRoute.tsx';
import { ProductRoute } from './ProductRoute.tsx';
import { ShopRoute } from './ShopRoute.tsx';

const AboutRoute = lazy(async () => {
  const mod = await import('./AboutRoute.tsx');
  return { default: mod.AboutRoute };
});

const LabRoute = lazy(async () => {
  const mod = await import('./LabRoute.tsx');
  return { default: mod.LabRoute };
});

const FilmsRoute = lazy(async () => {
  const mod = await import('./FilmsRoute.tsx');
  return { default: mod.FilmsRoute };
});

const AdminRoute = lazy(async () => {
  const mod = await import('./AdminRoute.tsx');
  return { default: mod.AdminRoute };
});

function RouteLoadingFallback({ label }: { label: string }) {
  return (
    <main
      aria-busy="true"
      className="flex flex-1 items-center justify-center px-[var(--pd-gutter)] pt-24 pb-16"
    >
      <p className="tabular-nums-mono text-xs tracking-[0.2em] text-fg-muted uppercase">
        Loading {label}...
      </p>
    </main>
  );
}

export const appRoutes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      {
        path: '/',
        element: <HomeRoute />,
      },
      {
        path: '/shop',
        element: <ShopRoute />,
      },
      {
        path: '/shop/:slug',
        element: <ProductRoute />,
      },
      {
        path: '/about',
        element: (
          <Suspense fallback={<RouteLoadingFallback label="Material Archive" />}>
            <AboutRoute />
          </Suspense>
        ),
      },
      {
        path: '/lab',
        element: (
          <Suspense fallback={<RouteLoadingFallback label="Studio Lab" />}>
            <LabRoute />
          </Suspense>
        ),
      },
      {
        path: '/films',
        element: (
          <Suspense fallback={<RouteLoadingFallback label="Motion Archive" />}>
            <FilmsRoute />
          </Suspense>
        ),
      },
      {
        path: '/contact',
        element: <ContactRoute />,
      },
      {
        path: '/admin',
        element: (
          <Suspense fallback={<RouteLoadingFallback label="Studio Admin CMS" />}>
            <AdminRoute />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: <NotFoundRoute />,
      },
    ],
  },
];
