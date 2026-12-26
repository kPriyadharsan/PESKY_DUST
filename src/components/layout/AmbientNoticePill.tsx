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
          className="pointer-events-none fixed right-0 bottom-5 left-0 z-30 flex justify-center px-4 md:bottom-7"
        >
          <div className="pointer-events-auto flex w-full max-w-2xl flex-col items-start justify-between gap-3 rounded-3xl border border-white/16 bg-[#1b1d22]/92 px-5 py-3.5 text-xs text-[#f7f6f2]/84 shadow-xl backdrop-blur-md sm:flex-row sm:items-center sm:rounded-pill">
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
