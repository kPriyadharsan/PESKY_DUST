import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Info } from 'lucide-react';
import { ContactGreeting } from '../components/contact/ContactGreeting.tsx';
import {
  INQUIRY_INTENTS,
  MockInquiryForm,
  type InquiryIntent,
} from '../components/contact/MockInquiryForm.tsx';
import { BRAND } from '../lib/brand.ts';
import { useUi } from '../state/uiStore.tsx';

export function ContactRoute() {
  const prefersReducedMotion = useReducedMotion();
  const { setShellTheme, resetShellTheme, openDemoNotice } = useUi();
  const [selectedIntent, setSelectedIntent] = useState<InquiryIntent | null>(null);

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#23262D',
      bgEdge: '#131518',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  return (
    <main
      aria-label="Studio Desk"
      className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between gap-3 px-[var(--pd-gutter)] pt-16 pb-4 sm:gap-5 md:pt-[4.75rem] md:pb-6"
    >
      <div className="my-auto space-y-4 sm:space-y-6">
        <ContactGreeting />

        <AnimatePresence mode="wait" initial={false}>
          {!selectedIntent ? (
            <motion.div
              key="intent-picker"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={
                prefersReducedMotion ? { duration: 0.08 } : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
              }
              className="grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {INQUIRY_INTENTS.map((intent, idx) => (
                <button
                  key={intent.id}
                  type="button"
                  onClick={() => setSelectedIntent(intent)}
                  className="group flex flex-col justify-between rounded-card border border-[var(--border-hairline)] bg-[#191c21]/85 p-3.5 text-left transition-colors hover:border-brass hover:bg-[#1f2329] sm:min-h-36 sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="tabular-nums-mono text-[11px] tracking-[0.2em] text-brass uppercase">
                      0{idx + 1}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-1 pt-2 sm:space-y-2 sm:pt-8">
                    <h2 className="font-display text-xl font-bold text-fg-primary">
                      {intent.label}
                    </h2>
                    <p className="text-xs leading-relaxed text-fg-secondary">
                      {intent.description}
                    </p>
                  </div>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`form-${selectedIntent.id}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={
                prefersReducedMotion ? { duration: 0.08 } : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <MockInquiryForm intent={selectedIntent} onBack={() => setSelectedIntent(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="flex flex-row items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3 text-xs text-fg-secondary sm:items-end sm:pt-5">
        <div className="min-w-0 space-y-1">
          <p className="tabular-nums-mono text-[10px] tracking-[0.2em] text-fg-muted uppercase">
            Fictional Project Desk
          </p>
          <p className="truncate text-[11px] text-fg-primary sm:text-xs">{BRAND.emailPlaceholder} · {BRAND.handlePlaceholder}</p>
          <p className="hidden max-w-[54ch] text-fg-muted sm:block">{BRAND.demoNotice}</p>
        </div>

        <button
          type="button"
          onClick={openDemoNotice}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-3 text-[10px] font-medium tracking-[0.12em] text-fg-primary uppercase transition-colors hover:border-brass sm:min-h-11 sm:gap-2 sm:px-4 sm:text-[11px]"
        >
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Demo Notice</span>
        </button>
      </footer>
    </main>
  );
}
