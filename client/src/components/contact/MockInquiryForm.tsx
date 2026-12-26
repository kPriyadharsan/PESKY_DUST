import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export type InquiryIntentId = 'product' | 'feedback' | 'issue';

export interface InquiryIntent {
  id: InquiryIntentId;
  label: string;
  description: string;
  placeholder: string;
}

export const INQUIRY_INTENTS: readonly InquiryIntent[] = [
  {
    id: 'product',
    label: 'Product Question',
    description: 'Ask about leather grades, skived dimensions, or edition polarity.',
    placeholder: 'Which card capacity fits comfortably in the Arc Card Sleeve?',
  },
  {
    id: 'feedback',
    label: 'Design Feedback',
    description: 'Share notes on typography, spacing, motion, or interaction craft.',
    placeholder: 'Thoughts on the showcase transitions or Studio Lab tools...',
  },
  {
    id: 'issue',
    label: 'Report an Issue',
    description: 'Flag a layout quirk, contrast edge case, or keyboard focus issue.',
    placeholder: 'Describe the viewport size and route where the issue appeared...',
  },
];

interface MockInquiryFormProps {
  intent: InquiryIntent;
  onBack: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function MockInquiryForm({ intent, onBack }: MockInquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter at least 2 characters for your display name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid demo email format (e.g. alex@example.com).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters in your demo note.';
    }
    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="space-y-5 rounded-card border border-emerald-400/30 bg-[#191f1d] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-300" aria-hidden="true" />
          <div className="space-y-2">
            <p className="tabular-nums-mono text-[11px] tracking-[0.2em] text-emerald-300 uppercase">
              Validation Passed · Not Transmitted
            </p>
            <h2 className="font-display text-2xl font-bold text-fg-primary">
              Demo Note Preview Complete
            </h2>
            <p className="max-w-[56ch] text-sm leading-relaxed text-fg-secondary">
              Your <strong className="text-fg-primary">{intent.label}</strong> entry was validated
              entirely in browser memory and discarded on refresh. Because PESKY DUST is a
              fictional portfolio demo, <strong className="text-fg-primary">no enquiry was sent
              or received</strong>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="inline-flex min-h-11 items-center rounded-pill bg-brass px-5 text-xs font-semibold tracking-[0.14em] text-[#161719] uppercase transition-colors hover:bg-brass-hover"
          >
            Compose Another Demo Note
          </button>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-[var(--border-pill)] px-5 text-xs font-medium tracking-[0.14em] text-fg-primary uppercase transition-colors hover:border-fg-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Choose Another Topic</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="pd-admin-scroll max-h-[calc(100dvh-5.5rem)] space-y-3 overflow-y-auto rounded-card border border-[var(--border-hairline)] bg-[#191c21]/92 p-4 sm:space-y-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="tabular-nums-mono text-[10px] tracking-[0.18em] text-brass uppercase">
            Demo Topic · Local Validation Only
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-fg-primary">{intent.label}</h2>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-[var(--border-pill)] bg-[#14161a] px-4 text-xs tracking-[0.12em] text-fg-secondary uppercase transition-colors hover:border-fg-primary hover:text-fg-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Go back</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="tabular-nums-mono block text-[11px] tracking-[0.14em] text-fg-secondary uppercase"
          >
            Name (placeholder)
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Alex Rivera"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="min-h-12 w-full rounded-xl border border-[var(--border-pill)] bg-[#121418] px-4 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brass focus:outline-none"
          />
          {errors.name && (
            <p id="contact-name-error" className="text-xs text-amber-300">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="tabular-nums-mono block text-[11px] tracking-[0.14em] text-fg-secondary uppercase"
          >
            Email (demo format only)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="alex@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="min-h-12 w-full rounded-xl border border-[var(--border-pill)] bg-[#121418] px-4 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brass focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs text-amber-300">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="tabular-nums-mono block text-[11px] tracking-[0.14em] text-fg-secondary uppercase"
        >
          Message (not sent)
        </label>
        <textarea
          id="contact-message"
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={intent.placeholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="w-full rounded-xl border border-[var(--border-pill)] bg-[#121418] px-4 py-3 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brass focus:outline-none"
        />
        {errors.message && (
          <p id="contact-message-error" className="text-xs text-amber-300">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-fg-muted">
          Submitting performs client-side validation only and transmits zero data.
        </p>

        <button
          type="submit"
          className="inline-flex min-h-12 items-center rounded-pill bg-brass px-6 text-xs font-semibold tracking-[0.16em] text-[#161719] uppercase transition-colors hover:bg-brass-hover"
        >
          Simulate Submit (Demo)
        </button>
      </div>
    </form>
  );
}
