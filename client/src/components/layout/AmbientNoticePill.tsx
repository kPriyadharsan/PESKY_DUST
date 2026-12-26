import { AnimatePresence, motion } from 'motion/react';
import { useUi } from '../../state/uiStore.tsx';

export function AmbientNoticePill() {
  const { noticeDismissed, activeOverlay, dismissNotice, openDemoNotice } = useUi();
  const visible = !noticeDismissed && activeOverlay === 'none';

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Fictional demo notice"
          data-polarity="dark"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed right-0 bottom-[max(2.75rem,calc(env(safe-area-inset-bottom)+2.5rem))] left-0 z-30 flex justify-center px-3.5 md:bottom-14 md:px-4"
        >
          <div className="pointer-events-auto flex w-full max-w-2xl flex-col items-start justify-between gap-2 rounded-3xl border border-white/16 bg-[#1b1d22]/92 px-4 py-2.5 text-[11px] text-[#f7f6f2]/84 shadow-xl backdrop-blur-md sm:flex-row sm:items-center sm:gap-3 sm:rounded-pill sm:px-5 sm:py-3 sm:text-xs">
            <p className="leading-relaxed">
              Fictional portfolio storefront. Local browser storage holds your demo bag only — no
              cookies, tracking, or real payments.
            </p>
            <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={openDemoNotice}
                className="inline-flex min-h-11 items-center rounded-pill border border-white/20 px-4 text-xs font-medium text-[#f7f6f2] transition-colors hover:border-white/45"
              >
                Details
              </button>
              <button
                type="button"
                onClick={dismissNotice}
                className="inline-flex min-h-11 items-center rounded-pill bg-[#f7f6f2] px-4 text-xs font-semibold text-[#161719] transition-opacity hover:opacity-90"
              >
                Got it
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
