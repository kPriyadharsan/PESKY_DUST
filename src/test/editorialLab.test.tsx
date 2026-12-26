import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App.tsx';
import { appRoutes } from '../routes/index.tsx';

describe('PESKY DUST M5 editorial, studio lab, films, and contact routes', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders all 4 Material Archive specimen plates on /about', async () => {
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
    expect(screen.getByRole('heading', { level: 2, name: /honest surfaces & dry texture/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /skived planes & locked tension/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /built to record quiet wear/i })).toBeInTheDocument();
  });

  it('operates all 4 Studio Lab instruments on /lab', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/lab'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole('heading', { level: 1, name: /material & signal instruments/i }),
    ).toBeInTheDocument();

    // 1. Colorway Contrast Mixer recalculates WCAG ratio
    const initialEdgeRatio = screen.getByTestId('mixer-edge-ratio').textContent;
    fireEvent.click(screen.getByRole('button', { name: /obsidian ink/i }));
    const updatedEdgeRatio = screen.getByTestId('mixer-edge-ratio').textContent;
    expect(updatedEdgeRatio).not.toBe(initialEdgeRatio);

    // 2. Patina Timeline Simulator updates Year readout
    const slider = screen.getByLabelText(/estimated rotation age/i);
    fireEvent.change(slider, { target: { value: '4.5' } });
    expect(screen.getByTestId('patina-year-readout')).toHaveTextContent('Year 4.5');

    // 3. Acoustic Bench user-triggered start / stop (safe fallback when Web Audio unavailable in jsdom)
    fireEvent.click(screen.getByRole('button', { name: /start tone/i }));
    expect(screen.getByTestId('acoustic-status').textContent).toMatch(/simulated|active/i);
    fireEvent.click(screen.getByRole('button', { name: /mute \/ stop/i }));
    expect(screen.getByTestId('acoustic-status').textContent).toMatch(/muted/i);

    // 4. Bench Terminal executes deterministic read-only commands
    const terminalInput = screen.getByLabelText(/pd>/i);
    fireEvent.change(terminalInput, { target: { value: 'polarity' } });
    fireEvent.click(screen.getByRole('button', { name: /^run$/i }));
    expect(screen.getByTestId('terminal-output')).toHaveTextContent(/dark:\s+8 editions/i);
    expect(screen.getByTestId('terminal-output')).toHaveTextContent(/light:\s+4 editions/i);
  });

  it('switches essays and playback state on /films', async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/films'] });
    render(<App router={router} />);

    expect(
      await screen.findByRole('heading', { level: 1, name: /three visual essays/i }),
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

    // Empty submit shows inline validation messages
    fireEvent.click(screen.getByRole('button', { name: /simulate submit/i }));
    expect(screen.getByText(/at least 2 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/valid demo email/i)).toBeInTheDocument();
    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();

    // Valid submit shows non-transmission confirmation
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
