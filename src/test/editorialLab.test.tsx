import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { appRoutes } from '../routes/index.tsx';

describe('PESKY DUST upgraded editorial, bestsellers lab, VHS archive, and contact routes', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('opens the 35mm contact sheet on /about and enters each specimen plate reader', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/about'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /quiet objects, documented/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();

    // Contact sheet initially displays all 4 chapter frames
    fireEvent.click(screen.getByRole('button', { name: /^material$/i }));
    expect(
      await screen.findByRole('heading', { level: 2, name: /honest surfaces & dry texture/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^construction$/i }));
    expect(
      await screen.findByRole('heading', { level: 2, name: /skived planes & locked tension/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^longevity$/i }));
    expect(
      await screen.findByRole('heading', { level: 2, name: /built to record quiet wear/i }),
    ).toBeInTheDocument();

    // Return to 35mm contact strip view
    fireEvent.click(screen.getByRole('button', { name: /strip/i }));
    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /strip/i })).not.toBeInTheDocument();
    });
  });

  it('boots the retro workstation into Best Sellers Ledger and operates all 5 lab tabs on /lab', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/lab'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole('heading', { level: 1, name: /under analysis/i }, { timeout: 4000 }),
    ).toBeInTheDocument();

    // Power on retro CRT workstation to reveal Best Sellers Ledger
    fireEvent.click(screen.getByRole('button', { name: /power on bestsellers analysis terminal/i }));
    expect(
      await screen.findByRole('heading', { level: 2, name: /best sellers ledger/i }),
    ).toBeInTheDocument();

    // 02 Contrast Mixer
    fireEvent.click(screen.getByRole('tab', { name: /contrast/i }));
    const initialEdgeRatio = (await screen.findByTestId('mixer-edge-ratio')).textContent;
    fireEvent.click(screen.getByRole('button', { name: /obsidian ink/i }));
    expect(screen.getByTestId('mixer-edge-ratio').textContent).not.toBe(initialEdgeRatio);

    // 03 Patina Timeline Simulator
    fireEvent.click(screen.getByRole('tab', { name: /patina/i }));
    const slider = await screen.findByLabelText(/estimated rotation age/i);
    fireEvent.change(slider, { target: { value: '4.5' } });
    expect(screen.getByTestId('patina-year-readout')).toHaveTextContent('Year 4.5');

    // 04 Acoustic Bench
    fireEvent.click(screen.getByRole('tab', { name: /signal/i }));
    fireEvent.click(await screen.findByRole('button', { name: /start tone/i }));
    expect(screen.getByTestId('acoustic-status').textContent).toMatch(/simulated|active/i);
    fireEvent.click(screen.getByRole('button', { name: /mute \/ stop/i }));
    expect(screen.getByTestId('acoustic-status').textContent).toMatch(/muted/i);

    // 05 Bench Terminal (includes new bestsellers command)
    fireEvent.click(screen.getByRole('tab', { name: /terminal/i }));
    const terminalInput = await screen.findByLabelText(/pd>/i);
    fireEvent.change(terminalInput, { target: { value: 'polarity' } });
    fireEvent.click(screen.getByRole('button', { name: /^run$/i }));
    expect(screen.getByTestId('terminal-output')).toHaveTextContent(/dark:\s+8 editions/i);
    expect(screen.getByTestId('terminal-output')).toHaveTextContent(/light:\s+4 editions/i);

    fireEvent.click(screen.getByRole('button', { name: /^bestsellers$/i }));
    expect(screen.getByTestId('terminal-output')).toHaveTextContent(/pinned best sellers/i);
  });

  it('displays the VHS cassette shelf on /films and launches the in-place reel player', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/films'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /studio tape archive/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /play tape reel 01/i }));
    expect(
      await screen.findByRole('region', { name: /playing visual essay tolerance & edge/i }),
    ).toBeInTheDocument();

    const playToggle = screen.getByRole('button', { name: /play|pause/i });
    const initialPressed = playToggle.getAttribute('aria-pressed');
    fireEvent.click(playToggle);
    expect(playToggle.getAttribute('aria-pressed')).not.toBe(initialPressed);

    fireEvent.click(screen.getByRole('button', { name: /next essay/i }));
    expect(
      await screen.findByRole('region', { name: /playing visual essay hardware in transit/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /back to shelf/i }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /studio tape archive/i }),
    ).toBeInTheDocument();
  });

  it('validates the fictional contact form and explicitly confirms non-transmission on /contact', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/contact'] });
    render(<App router={router} />);

    fireEvent.click(screen.getByRole('button', { name: /submit an idea/i }));
    expect(await screen.findByLabelText(/name \(placeholder\)/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Submit an idea' })).toBeInTheDocument();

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
