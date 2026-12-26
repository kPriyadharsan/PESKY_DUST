import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { appRoutes } from '../routes/index.tsx';

describe('PESKY DUST M5 editorial, studio lab, films, and contact routes', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('steps through all 4 Material Archive specimen plates on /about inside a single screen', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/about'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /quiet objects, documented/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /proportion before ornament/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^material$/i }));
    expect(await screen.findByRole('heading', { level: 2, name: /honest surfaces & dry texture/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^construction$/i }));
    expect(await screen.findByRole('heading', { level: 2, name: /skived planes & locked tension/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^longevity$/i }));
    expect(await screen.findByRole('heading', { level: 2, name: /built to record quiet wear/i })).toBeInTheDocument();
  });

  it('operates all 4 tabbed Studio Lab instruments on /lab', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/lab'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /material & signal instruments/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();

    // 1. Colorway Contrast Mixer (default active tab)
    const initialEdgeRatio = screen.getByTestId('mixer-edge-ratio').textContent;
    fireEvent.click(screen.getByRole('button', { name: /obsidian ink/i }));
    expect(screen.getByTestId('mixer-edge-ratio').textContent).not.toBe(initialEdgeRatio);

    // 2. Patina Timeline Simulator tab
    fireEvent.click(screen.getByRole('tab', { name: /patina timeline/i }));
    const slider = await screen.findByLabelText(/estimated rotation age/i);
    fireEvent.change(slider, { target: { value: '4.5' } });
    expect(screen.getByTestId('patina-year-readout')).toHaveTextContent('Year 4.5');

    // 3. Acoustic Bench tab
    fireEvent.click(screen.getByRole('tab', { name: /acoustic bench/i }));
    fireEvent.click(await screen.findByRole('button', { name: /start tone/i }));
    expect(screen.getByTestId('acoustic-status').textContent).toMatch(/simulated|active/i);
    fireEvent.click(screen.getByRole('button', { name: /mute \/ stop/i }));
    expect(screen.getByTestId('acoustic-status').textContent).toMatch(/muted/i);

    // 4. Bench Terminal tab
    fireEvent.click(screen.getByRole('tab', { name: /bench terminal/i }));
    const terminalInput = await screen.findByLabelText(/pd>/i);
    fireEvent.change(terminalInput, { target: { value: 'polarity' } });
    fireEvent.click(screen.getByRole('button', { name: /^run$/i }));
    expect(screen.getByTestId('terminal-output')).toHaveTextContent(/dark:\s+8 editions/i);
    expect(screen.getByTestId('terminal-output')).toHaveTextContent(/light:\s+4 editions/i);
  });

  it('switches essays and playback state on /films', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/films'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /three visual essays/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();

    const playToggle = screen.getByRole('button', { name: /play|pause/i });
    const initialPressed = playToggle.getAttribute('aria-pressed');
    fireEvent.click(playToggle);
    expect(playToggle.getAttribute('aria-pressed')).not.toBe(initialPressed);

    fireEvent.click(screen.getByRole('tab', { name: /hardware in transit/i }));
    expect(screen.getByRole('region', { name: /playing visual essay hardware in transit/i })).toBeInTheDocument();
  });

  it('validates the fictional contact form and explicitly confirms non-transmission on /contact', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/contact'] });
    render(<App router={router} />);

    fireEvent.click(screen.getByRole('button', { name: /product question/i }));
    expect(await screen.findByLabelText(/name \(placeholder\)/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Product Question' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /simulate submit/i }));
    expect(screen.getByText(/at least 2 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/valid demo email/i)).toBeInTheDocument();
    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/name \(placeholder\)/i), { target: { value: 'Alex' } });
    fireEvent.change(screen.getByLabelText(/email \(demo format only\)/i), {
      target: { value: 'alex@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/message \(not sent\)/i), {
      target: { value: 'Curious about card capacity in the slim sleeve.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /simulate submit/i }));

    expect(screen.getByText(/no enquiry was sent/i)).toBeInTheDocument();
  });
});
