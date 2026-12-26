import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { appRoutes } from '../routes/index.tsx';
import { INTRO_SESSION_KEY } from '../routes/HomeRoute.tsx';

describe('PESKY DUST M3 intro and interactive showcase', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it('allows skipping intro on / and persists pd_intro_seen in sessionStorage', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/'] });
    render(<App router={router} />);

    expect(screen.getByRole('button', { name: /skip intro/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /skip intro/i }));

    expect(window.sessionStorage.getItem(INTRO_SESSION_KEY)).toBe('1');
    expect(
      await screen.findByRole('region', { name: /filter products/i }).catch(() =>
        screen.getByRole('navigation', { name: /filter products/i }),
      ),
    ).toBeInTheDocument();
  });

  it('filters all 12 SKUs across 3 categories, updates counter, and switches dark/light polarity', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/shop'] });
    const { container } = render(<App router={router} />);

    const filterNav = screen.getByRole('navigation', { name: /filter products/i });
    expect(filterNav).toHaveTextContent('All');
    expect(filterNav).toHaveTextContent('12');
    expect(filterNav).toHaveTextContent('5');
    expect(filterNav).toHaveTextContent('4');
    expect(filterNav).toHaveTextContent('3');

    // Initial SKU 01 (Fold Bi-Wallet Smoked Umber) is dark polarity
    const frameShell = container.querySelector('.pd-frame-shell');
    expect(frameShell).toHaveAttribute('data-polarity', 'dark');
    expect(screen.getByText('01 / 12')).toBeInTheDocument();

    // Advance twice to Arc Card Sleeve Raw Parchment (light polarity!)
    fireEvent.click(screen.getByRole('button', { name: /next product/i }));
    expect(screen.getByText('02 / 12')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /next product/i }));
    expect(screen.getByText('03 / 12')).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Arc Card Sleeve' }),
    ).toBeInTheDocument();
    expect(frameShell).toHaveAttribute('data-polarity', 'light');

    // Keyboard ArrowLeft steps back to Oxblood (dark)
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByText('02 / 12')).toBeInTheDocument();
    expect(frameShell).toHaveAttribute('data-polarity', 'dark');

    // Filter to Everyday Carry (4 SKUs / 3 families)
    fireEvent.click(screen.getByRole('button', { name: /carry/i }));
    expect(screen.getByText('01 / 04')).toBeInTheDocument();
    expect(screen.getByText('3 families')).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Key Tether 02' }),
    ).toBeInTheDocument();

    // Filter to Apparel & Objects (3 SKUs / 2 families)
    fireEvent.click(screen.getByRole('button', { name: /objects/i }));
    expect(screen.getByText('01 / 03')).toBeInTheDocument();
    expect(screen.getByText('2 families')).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Six-Panel Cap' }),
    ).toBeInTheDocument();
  });

  it('ignores horizontal wheel (deltaX) scrolling and steps cleanly on vertical wheel (deltaY)', () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/shop'] });
    render(<App router={router} />);

    const main = screen.getByRole('main', { name: /interactive product showcase/i });
    expect(screen.getByText('01 / 12')).toBeInTheDocument();

    fireEvent.wheel(main, { deltaX: 220, deltaY: 0 });
    fireEvent.wheel(main, { deltaX: -220, deltaY: 0 });
    expect(screen.getByText('01 / 12')).toBeInTheDocument();

    fireEvent.wheel(main, { deltaX: 0, deltaY: 80 });
    expect(screen.getByText('02 / 12')).toBeInTheDocument();
  });
});
