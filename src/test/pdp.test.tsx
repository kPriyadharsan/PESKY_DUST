import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { PRODUCT_FAMILIES } from '../data/catalog.ts';
import { appRoutes } from '../routes/index.tsx';

describe('PESKY DUST M4 product detail pages', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('resolves all 8 product families and all 12 variant destinations', () => {
    for (const family of PRODUCT_FAMILIES) {
      for (const variant of family.variants) {
        const router = createMemoryRouter(appRoutes, {
          initialEntries: [`/shop/${family.slug}?variant=${variant.id}`],
        });
        const { unmount } = render(<App router={router} />);
        expect(
          screen.getByRole('heading', { level: 1, name: family.name }),
        ).toBeInTheDocument();
        expect(screen.getByText(`${variant.editionLabel} Edition`)).toBeInTheDocument();
        unmount();
      }
    }
  });

  it('supports swatch URL sync, Front/Back angle toggle, and Details specification sub-tabs', async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ['/shop/fold-wallet?variant=smoked-umber'],
    });
    render(<App router={router} />);

    // Verified back angle exists on Fold Bi-Wallet
    const backAngleBtn = screen.getByRole('button', { name: /^back$/i });
    fireEvent.click(backAngleBtn);
    expect(backAngleBtn).toHaveAttribute('aria-pressed', 'true');

    // Switch variant via swatch button
    fireEvent.click(screen.getByRole('button', { name: /switch to oxblood edition/i }));
    expect(router.state.location.search).toBe('?variant=oxblood');
    expect(await screen.findByText('Oxblood Edition')).toBeInTheDocument();

    // Switch to Details mode inside <main> and inspect all 3 sub-tabs
    const main = screen.getByRole('main');
    fireEvent.click(within(main).getByRole('button', { name: /^details$/i }));
    expect(await within(main).findByRole('tab', { name: /information/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByText(/full-grain vegetable-tanned bridle leather/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /materials & care/i }));
    expect(screen.getByText(/beeswax balm/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /demo shipping/i }));
    expect(screen.getByText(/fictional storefront disclosure/i)).toBeInTheDocument();
  });

  it('renders a helpful fallback when an unknown product slug is requested', () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ['/shop/missing-object'],
    });
    render(<App router={router} />);
    expect(
      screen.getByRole('heading', { level: 1, name: /product family not found/i }),
    ).toBeInTheDocument();
  });
});
