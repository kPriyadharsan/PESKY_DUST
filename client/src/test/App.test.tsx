import { render, screen, within } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { BRAND_ASSETS } from '../lib/brandAssets.ts';
import { appRoutes } from '../routes/index.tsx';

describe('PESKY DUST route matrix', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it('renders the home intro route with official brand logo, header lockup, footer, and tagline', () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/'] });
    render(<App router={router} />);

    expect(screen.getByRole('heading', { level: 1, name: 'PESKY DUST' })).toBeInTheDocument();
    expect(screen.getAllByText('Objects of quiet utility.').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/fictional accessories storefront demo/i)).toBeInTheDocument();

    const header = screen.getByRole('banner');
    const homeLink = within(header).getByRole('link', { name: 'PESKY DUST — Home' });
    const headerIcon = homeLink.querySelector('img');
    expect(headerIcon).toHaveAttribute('src', BRAND_ASSETS.mascotIcon);

    const intro = screen.getByRole('region', { name: /PESKY DUST Studio Introduction/i });
    const introLogo = within(intro).getByAltText('PESKY DUST official logo');
    expect(introLogo).toHaveAttribute('src', BRAND_ASSETS.logoMaster);

    const footer = screen.getByRole('contentinfo', { name: /PESKY DUST site footer/i });
    expect(footer).toBeInTheDocument();
    expect(within(footer).getByText('Objects of quiet utility.')).toBeInTheDocument();
    const footerHomeLink = within(footer).getByRole('link', { name: 'PESKY DUST — Home' });
    expect(footerHomeLink.querySelector('img')).toHaveAttribute('src', BRAND_ASSETS.mascotIcon);
  });

  it('resolves all storefront routes including upgraded sections, admin CMS, PDP, and 404 with consistent footer', async () => {
    const cases: Array<{ path: string; heading: RegExp | string }> = [
      { path: '/shop', heading: 'Collection' },
      { path: '/shop/fold-wallet', heading: 'Fold Bi-Wallet' },
      { path: '/about', heading: /Quiet Objects, Documented/i },
      { path: '/lab', heading: /Under analysis/i },
      { path: '/films', heading: /Studio Tape Archive/i },
      { path: '/contact', heading: /Hey there!/i },
      { path: '/admin', heading: /Studio Admin CMS/i },
      { path: '/nonexistent-route', heading: 'Page Not Found' },
    ];

    for (const testCase of cases) {
      const router = createMemoryRouter(appRoutes, { initialEntries: [testCase.path] });
      const { unmount } = render(<App router={router} />);
      expect(
        await screen.findByRole('heading', { level: 1, name: testCase.heading }, { timeout: 4000 }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('contentinfo', { name: /PESKY DUST site footer/i }),
      ).toBeInTheDocument();
      if (testCase.path === '/nonexistent-route') {
        expect(screen.getByAltText('PESKY DUST official logo')).toHaveAttribute(
          'src',
          BRAND_ASSETS.logoFull,
        );
      }
      unmount();
    }
  }, 15000);
});
