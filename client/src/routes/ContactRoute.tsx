import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtSign, Info } from 'lucide-react';
import { MockInquiryForm, type InquiryIntent } from '../components/contact/MockInquiryForm.tsx';
import { getDayPeriod } from '../lib/format.ts';
import { useCms } from '../state/cmsStore.tsx';
import { useUi } from '../state/uiStore.tsx';

export function ContactRoute() {
  const prefersReducedMotion = useReducedMotion();
  const { brand, contact } = useCms();
  const { setShellTheme, resetShellTheme, openDemoNotice } = useUi();
  const [selectedIntent, setSelectedIntent] = useState<InquiryIntent | null>(null);

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#0F2250',
      bgEdge: '#040814',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  const period = getDayPeriod();

  return (
    <main
      aria-label="Studio Desk"
      className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col items-center justify-center px-[var(--pd-gutter)] pt-20 pb-6 md:pt-24 [@media(max-height:520px)]:pt-16 [@media(max-height:520px)]:pb-3"
    >
      <AnimatePresence mode="wait" initial={false}>
        {!selectedIntent ? (
          <motion.div
            key="contact-landing"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={
              prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex w-full max-w-3xl flex-col items-center text-center"
          >
            <p className="tabular-nums-mono mb-3 text-[10px] tracking-[0.26em] text-[#7AA7FF]/55 uppercase [@media(max-height:520px)]:mb-1.5 [@media(max-height:520px)]:hidden">
              Studio Desk · {brand.name}
            </p>

            <h1 className="font-display text-[clamp(1.55rem,min(5vw,7.4dvh),3.55rem)] leading-[1.06] font-bold tracking-[-0.025em] text-white">
              <span>{contact.headlinePrefix} </span>
              <span className="font-serif font-normal text-[#5E93FF] italic drop-shadow-[0_0_24px_rgba(94,147,255,0.45)]">
                {period}
              </span>
              <span> {contact.headlineSuffix}</span>
            </h1>

            <p className="mt-4 max-w-[50ch] text-xs leading-relaxed text-[#C9D6F2]/75 sm:text-sm [@media(max-height:520px)]:mt-2">
              {contact.deskSubtitle}
            </p>

            {/* Primary 3 centered outlined intent pills */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 [@media(max-height:520px)]:mt-3.5 [@media(max-height:520px)]:gap-2">
              {contact.intents.map((intent) => (
                <button
                  key={intent.id}
                  type="button"
                  onClick={() => setSelectedIntent(intent)}
                  className="inline-flex min-h-11 items-center rounded-pill border border-[#5E93FF]/45 bg-[#0C1938]/75 px-5 text-xs font-medium text-[#DCE7FF] shadow-[0_0_20px_rgba(62,118,245,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8BB4FF] hover:bg-[#173068]/90 hover:text-white [@media(max-height:520px)]:min-h-10 [@media(max-height:520px)]:px-4"
                >
                  {intent.label}
                </button>
              ))}
            </div>

            {/* Secondary subtle pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 [@media(max-height:520px)]:mt-2">
              <span className="inline-flex min-h-10 items-center gap-1.5 rounded-pill border border-white/15 bg-white/[0.04] px-4 text-xs text-[#C9D6F2]/80 [@media(max-height:520px)]:min-h-9">
                <AtSign className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{brand.handlePlaceholder}</span>
              </span>

              <button
                type="button"
                onClick={openDemoNotice}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-pill border border-white/15 bg-white/[0.04] px-4 text-xs text-[#C9D6F2]/85 transition-colors hover:border-white/40 hover:text-white [@media(max-height:520px)]:min-h-9"
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Demo Notice</span>
              </button>
            </div>

            <p className="tabular-nums-mono mt-7 text-[10px] tracking-[0.14em] text-[#9FB4DC]/55 uppercase [@media(max-height:520px)]:hidden">
              {brand.emailPlaceholder} · {contact.clockNote}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={`form-${selectedIntent.id}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={
              prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
            className="w-full max-w-3xl"
          >
            <MockInquiryForm intent={selectedIntent} onBack={() => setSelectedIntent(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
