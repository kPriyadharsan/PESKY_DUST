import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { appRoutes } from '../routes/index.tsx';
import { CMS_STORAGE_KEY } from '../state/cmsStore.tsx';

describe('PESKY DUST Demo Admin CMS (/admin)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it('adds a new product family in /admin, persists pd_cms_v1, and shows it live on its PDP route', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/admin'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole('heading', { level: 1, name: /studio admin cms/i }, { timeout: 4000 }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^add$/i }));
    fireEvent.change(screen.getByLabelText(/product name/i), { target: { value: 'Pocket Compass' } });
    fireEvent.change(screen.getByLabelText(/url slug/i), { target: { value: 'pocket-compass' } });
    fireEvent.change(screen.getByLabelText(/demo price \(usd\)/i), { target: { value: '140' } });
    fireEvent.click(screen.getByRole('button', { name: /save product/i }));

    expect(await screen.findByText(/saved "pocket compass"/i)).toBeInTheDocument();

    const stored = window.localStorage.getItem(CMS_STORAGE_KEY);
    expect(stored).toContain('"pocket-compass"');
    expect(stored).toContain('Pocket Compass');

    fireEvent.click(screen.getByRole('link', { name: /view pdp/i }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Pocket Compass' }),
    ).toBeInTheDocument();
  });

  it('updates Contact desk copy live and restores defaults from Backup / Reset', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/admin'] });
    render(<App router={router} />);

    await screen.findByRole('heading', { level: 1, name: /studio admin cms/i }, { timeout: 4000 });

    fireEvent.click(screen.getByRole('tab', { name: /brand & contact/i }));
    fireEvent.change(await screen.findByLabelText(/pill 1 label/i), {
      target: { value: 'Pitch a collab' },
    });
    fireEvent.click(screen.getByRole('button', { name: /save site copy/i }));
    expect(await screen.findByText(/updated brand identity/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /preview \/contact/i }));
    expect(
      await screen.findByRole('button', { name: 'Pitch a collab' }),
    ).toBeInTheDocument();

    // Navigate back to /admin and reset all defaults
    await router.navigate('/admin');
    fireEvent.click(await screen.findByRole('tab', { name: /backup \/ reset/i }));
    fireEvent.click(await screen.findByRole('button', { name: /reset all to defaults/i }));
    fireEvent.click(screen.getByRole('button', { name: /confirm reset/i }));
    expect(await screen.findByText(/restored all pesky dust defaults/i)).toBeInTheDocument();
  });

  it('allows managing Best Sellers order inside /admin', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/admin'] });
    render(<App router={router} />);

    await screen.findByRole('heading', { level: 1, name: /studio admin cms/i }, { timeout: 4000 });

    fireEvent.click(screen.getByRole('tab', { name: /best sellers/i }));
    const moveDownBtn = await screen.findByRole('button', { name: /move pd-fw-01 down/i });
    fireEvent.click(moveDownBtn);

    const [pinnedList] = within(screen.getByRole('tabpanel')).getAllByRole('list');
    const items = within(pinnedList!).getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('PD-AS-01');
    expect(items[1]).toHaveTextContent('PD-FW-01');
  });
});
