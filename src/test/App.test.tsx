import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { appRoutes } from '../routes/index.tsx';

describe('PESKY DUST route matrix', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it('renders the home intro route with brand identity and tagline', () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/'] });
    render(<App router={router} />);

    expect(screen.getByRole('heading', { level: 1, name: 'PESKY DUST' })).toBeInTheDocument();
    expect(screen.getByText('Objects of quiet utility.')).toBeInTheDocument();
    expect(screen.getByText(/fictional accessories storefront demo/i)).toBeInTheDocument();
  });

  it('resolves all storefront routes including lazy archive/lab/films, PDP, and 404', async () => {
    const cases: Array<{ path: string; heading: RegExp | string }> = [
      { path: '/shop', heading: 'Collection' },
      { path: '/shop/fold-wallet', heading: 'Fold Bi-Wallet' },
      { path: '/about', heading: /Quiet Objects, Documented/i },
      { path: '/lab', heading: /Material & Signal Instruments/i },
      { path: '/films', heading: /Three Visual Essays/i },
      { path: '/contact', heading: /Good (morning|afternoon|evening)/i },
      { path: '/nonexistent-route', heading: 'Page Not Found' },
    ];

    for (const testCase of cases) {
      const router = createMemoryRouter(appRoutes, { initialEntries: [testCase.path] });
      const { unmount } = render(<App router={router} />);
      expect(
        await screen.findByRole('heading', { level: 1, name: testCase.heading }),
      ).toBeInTheDocument();
      unmount();
    }
  });
});
