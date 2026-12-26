import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { appRoutes } from '../routes/index.tsx';
import { CART_STORAGE_KEY } from '../state/cartStore.tsx';
import { NOTICE_STORAGE_KEY } from '../state/uiStore.tsx';

describe('PESKY DUST shared shell, 3-level menu, and demo cart', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it('drills through the 3-level command menu, checks upgraded labels, navigates to a product family, and closes on Escape', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/'] });
    render(<App router={router} />);

    const menuButton = screen.getByRole('button', { name: /open menu/i });
    fireEvent.click(menuButton);

    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    expect(nav).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /bestsellers/i })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /motion pictures/i })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /about us/i })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /contact/i })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /admin/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: /primary navigation/i }),
      ).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const reopenedNav = await screen.findByRole('navigation', { name: /primary navigation/i });

    fireEvent.click(within(reopenedNav).getByRole('button', { name: /collection/i }));
    expect(await within(reopenedNav).findByText('View All Collection')).toBeInTheDocument();

    fireEvent.click(within(reopenedNav).getByRole('button', { name: /^leather/i }));
    const arcLink = await within(reopenedNav).findByRole('link', { name: /arc card sleeve/i });
    expect(arcLink).toBeInTheDocument();

    fireEvent.click(arcLink);
    expect(router.state.location.pathname).toBe('/shop/arc-sleeve');
    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: /primary navigation/i }),
      ).not.toBeInTheDocument();
    });
  });

  it('supports adding from PDP to demo bag, adjusting quantity, persisting pd_cart_v1, and simulating demo checkout', async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ['/shop/fold-wallet?variant=oxblood'],
    });
    render(<App router={router} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Fold Bi-Wallet' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^add to bag$/i }));

    const dialog = await screen.findByRole('dialog', { name: /demo bag/i });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('Oxblood')).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole('button', { name: /increase quantity of fold bi-wallet oxblood/i }),
    );
    expect(within(dialog).getAllByText('$330')).toHaveLength(2);

    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    expect(stored).toBe('{"v":1,"items":[{"sku":"PD-FW-02","quantity":2}]}');

    fireEvent.click(within(dialog).getByRole('button', { name: /simulate demo order/i }));
    expect(within(dialog).getByText(/simulation complete/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/no order was placed/i)).toBeInTheDocument();
    expect(window.localStorage.getItem(CART_STORAGE_KEY)).toBeNull();

    fireEvent.click(within(dialog).getByRole('button', { name: /continue exploring/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /demo bag/i })).not.toBeInTheDocument();
    });
  });

  it('persists ambient notice dismissal and opens the project notice modal without overlay conflict', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/'] });
    render(<App router={router} />);

    const noticeRegion = screen.getByRole('complementary', { name: /fictional demo notice/i });
    fireEvent.click(within(noticeRegion).getByRole('button', { name: /details/i }));

    await waitFor(() => {
      expect(
        screen.queryByRole('complementary', { name: /fictional demo notice/i }),
      ).not.toBeInTheDocument();
    });

    const modal = await screen.findByRole('dialog', { name: /fictional storefront demo/i });
    expect(modal).toBeInTheDocument();

    fireEvent.click(within(modal).getByRole('button', { name: /understood/i }));
    expect(window.localStorage.getItem(NOTICE_STORAGE_KEY)).toBe('1');

    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /fictional storefront demo/i }),
      ).not.toBeInTheDocument();
    });
    expect(
      screen.queryByRole('complementary', { name: /fictional demo notice/i }),
    ).not.toBeInTheDocument();
  });
});
