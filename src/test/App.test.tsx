import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { appRoutes } from '../routes/index.tsx';

describe('PESKY DUST Milestone 0 foundation', () => {
  it('renders the home route with brand identity and tagline', () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/'] });
    render(<App router={router} />);

    expect(screen.getByRole('heading', { level: 1, name: 'PESKY DUST' })).toBeInTheDocument();
    expect(screen.getByText('Objects of quiet utility.')).toBeInTheDocument();
    expect(screen.getByText(/fictional accessories storefront demo/i)).toBeInTheDocument();
  });

  it('resolves placeholder routes including dynamic product slug and 404', () => {
    const cases: Array<{ path: string; heading: string }> = [
      { path: '/shop', heading: 'Collection' },
      { path: '/shop/fold-wallet', heading: 'Product Detail' },
      { path: '/about', heading: 'Material Archive' },
      { path: '/lab', heading: 'Studio Lab' },
      { path: '/films', heading: 'Motion Archive' },
      { path: '/contact', heading: 'Studio Desk' },
      { path: '/nonexistent-route', heading: 'Page Not Found' },
    ];

    for (const testCase of cases) {
      const router = createMemoryRouter(appRoutes, { initialEntries: [testCase.path] });
      const { unmount } = render(<App router={router} />);
      expect(screen.getByRole('heading', { level: 1, name: testCase.heading })).toBeInTheDocument();
      unmount();
    }
  });
});
