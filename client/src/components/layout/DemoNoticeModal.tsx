import { useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND } from '../../lib/brand.ts';
import { useFocusTrap } from '../../lib/focusTrap.ts';
import { CART_STORAGE_KEY } from '../../state/cartStore.tsx';
import { NOTICE_STORAGE_KEY, useUi } from '../../state/uiStore.tsx';
import { BrandLogo } from '../brand/BrandLogo.tsx';

export function DemoNoticeModal() {
  const { isDemoNoticeOpen, closeOverlays, dismissNotice } = useUi();
  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap({
    isOpen: isDemoNoticeOpen,
    containerRef: dialogRef,
    onClose: closeOverlays,
  });

  function handleAcknowledge() {
    dismissNotice();
    closeOverlays();
  }

  return (
    <AnimatePresence>
      {isDemoNoticeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          data-polarity="dark"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            onClick={closeOverlays}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />

          <motion.div
            ref={dialogRef}
            id="pd-demo-notice-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pd-demo-notice-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pd-admin-scroll relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/16 bg-[#181a1e] p-5 text-[#f7f6f2] shadow-2xl md:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 text-brass">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums-mono text-[11px] tracking-[0.2em] uppercase">
                  Project Scope & Privacy Notice
                </span>
              </div>
              <button
                type="button"
                onClick={closeOverlays}
                aria-label="Close project notice"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/14 text-[#f7f6f2]/80 transition-colors hover:border-white/40 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <BrandLogo
                variant="full"
                className="hidden h-20 w-20 rounded-2xl sm:inline-flex"
              />
              <h2
                id="pd-demo-notice-title"
                className="font-display text-2xl font-bold tracking-[-0.02em] uppercase"
              >
                {BRAND.name} — Fictional Storefront Demo
              </h2>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#f7f6f2]/76">
              <p>
                <strong>{BRAND.name}</strong> is an entirely fictional everyday-carry and
                accessories brand created as a standalone frontend engineering showcase.
              </p>
              <p>
                All catalog editions, specifications, and USD figures are illustrative demo content.
                No physical inventory exists, no real orders can be placed, and no payment details
                are ever requested or processed.
              </p>
              <p>
                This site uses zero analytics trackers, zero third-party cookies, and zero IP
                geolocation. Browser <code>localStorage</code> stores only{' '}
                <code className="tabular-nums-mono text-xs text-[#f7f6f2]">{CART_STORAGE_KEY}</code>{' '}
                (demo bag SKU codes and quantities),{' '}
                <code className="tabular-nums-mono text-xs text-[#f7f6f2]">pd_cms_v1</code>{' '}
                (optional local Demo Admin edits), and{' '}
                <code className="tabular-nums-mono text-xs text-[#f7f6f2]">
                  {NOTICE_STORAGE_KEY}
                </code>{' '}
                (banner dismissal).
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/12 pt-5">
              <button
                type="button"
                onClick={handleAcknowledge}
                className="inline-flex min-h-11 items-center rounded-pill bg-brass px-6 text-sm font-semibold text-[#161719] transition-colors hover:bg-brass-hover"
              >
                Understood
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
