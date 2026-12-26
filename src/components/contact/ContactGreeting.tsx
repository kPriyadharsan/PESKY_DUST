import { getDayPeriod } from '../../lib/format.ts';

const GREETING_COPY = {
  morning: {
    prefix: 'Good morning',
    note: 'Desk hours simulation — client-side local clock only, zero geolocation.',
  },
  afternoon: {
    prefix: 'Good afternoon',
    note: 'Desk hours simulation — client-side local clock only, zero geolocation.',
  },
  evening: {
    prefix: 'Good evening',
    note: 'Desk hours simulation — client-side local clock only, zero geolocation.',
  },
} as const;

export function ContactGreeting() {
  const period = getDayPeriod();
  const copy = GREETING_COPY[period];

  return (
    <header className="space-y-4">
      <p className="tabular-nums-mono text-[11px] tracking-[0.22em] text-brass uppercase">
        07 · Studio Desk
      </p>
      <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-fg-primary sm:text-5xl md:text-6xl">
        <span>{copy.prefix}. </span>
        <span className="font-serif font-normal text-fg-secondary italic">
          How can the desk help?
        </span>
      </h1>
      <p className="max-w-[56ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
        Choose a topic below to preview the validated fictional inquiry flow. No messages are
        transmitted, emailed, or stored on any server.
      </p>
      <p className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
        {copy.note}
      </p>
    </header>
  );
}
