import { useRef } from 'react';
import { LayoutGrid, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router';
import { useFocusTrap } from '../../lib/focusTrap.ts';
import { useCart } from '../../state/cartStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { PeskyDustWordmark } from '../brand/PeskyDustWordmark.tsx';
import { MenuLevels } from './MenuLevels.tsx';

export function FloatingHeader() {
  const { isMenuOpen, isCartOpen, toggleMenu, toggleCart, closeOverlays } = useUi();
  const { totalQuantity } = useCart();

  const headerCardRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useFocusTrap({
    isOpen: isMenuOpen,
    containerRef: headerCardRef,
    onClose: closeOverlays,
    returnFocusRef: menuTriggerRef,
  });

  return (
    <>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            onClick={closeOverlays}
            className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <header className="pointer-events-none fixed top-3.5 right-0 left-0 z-40 px-3.5 md:top-6 md:px-6">
        <motion.div
          ref={headerCardRef}
          layout
          transition={{ type: 'spring', stiffness: 320, damping: 30, mass: 0.85 }}
          className={`pointer-events-auto mx-auto w-full border shadow-xl backdrop-blur-xl transition-colors ${
            isMenuOpen
              ? 'max-w-[480px] rounded-3xl border-[var(--border-pill)] bg-[var(--surface-command-card)]'
              : 'max-w-[460px] rounded-[28px] border-[var(--border-pill)] bg-[var(--surface-pill)]'
          }`}
        >
          <div className="flex min-h-13 items-center justify-between gap-2 px-3 py-1">
            <Link
              to="/"
              onClick={closeOverlays}
              className="inline-flex min-h-11 items-center rounded-pill px-2.5 transition-opacity hover:opacity-85"
            >
              <PeskyDustWordmark />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                ref={menuTriggerRef}
                type="button"
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
                aria-controls="pd-command-menu"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border transition-colors ${
                  isMenuOpen
                    ? 'border-transparent bg-[var(--surface-pill-active)] text-[var(--fg-pill-active)]'
                    : 'border-[var(--border-hairline)] bg-[var(--surface-glass)] text-fg-primary hover:border-[var(--fg-primary)]'
                }`}
              >
                {isMenuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <span
                aria-hidden="true"
                className="mx-0.5 h-5 w-px bg-[var(--border-hairline)]"
              />

              <button
                type="button"
                onClick={toggleCart}
                aria-expanded={isCartOpen}
                aria-controls="pd-cart-drawer"
                aria-label={`Open demo bag, ${totalQuantity} ${
                  totalQuantity === 1 ? 'item' : 'items'
                }`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-3.5 text-fg-primary transition-colors hover:border-[var(--fg-primary)]"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums-mono inline-flex min-w-5 items-center justify-center rounded-full bg-[var(--surface-pill-active)] px-1.5 py-0.5 text-[11px] leading-none font-semibold text-[var(--fg-pill-active)]">
                  {totalQuantity}
                </span>
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {isMenuOpen && (
              <motion.nav
                id="pd-command-menu"
                aria-label="Primary navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <MenuLevels />
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>
      </header>
    </>
  );
}
