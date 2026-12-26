import { useRef } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router';
import { useFocusTrap } from '../../lib/focusTrap.ts';
import { useCart } from '../../state/cartStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { BrandLogo } from '../brand/BrandLogo.tsx';
import { MenuLevels } from './MenuLevels.tsx';

function DotGridToggleIcon({ isOpen }: { isOpen: boolean }) {
  // Reference-inspired crisp 3x3 circular dot matrix that morphs smoothly into an X when expanded
  const dots = [
    { x: 4, y: 4 },
    { x: 10, y: 4 },
    { x: 16, y: 4 },
    { x: 4, y: 10 },
    { x: 10, y: 10 },
    { x: 16, y: 10 },
    { x: 4, y: 16 },
    { x: 10, y: 16 },
    { x: 16, y: 16 },
  ];

  return (
    <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" className="overflow-visible">
      {dots.map((dot, idx) => {
        const isCorner = idx === 0 || idx === 2 || idx === 6 || idx === 8;
        const isCenter = idx === 4;
        const targetX = isOpen ? (isCorner || isCenter ? 10 + (dot.x - 10) * 0.8 : 10) : dot.x;
        const targetY = isOpen ? (isCorner || isCenter ? 10 + (dot.y - 10) * 0.8 : 10) : dot.y;
        const opacity = isOpen ? (isCorner || isCenter ? 1 : 0) : 1;
        return (
          <motion.circle
            key={idx}
            initial={false}
            animate={{ cx: targetX, cy: targetY, opacity, r: isOpen && isCenter ? 1.8 : 1.55 }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            fill="currentColor"
          />
        );
      })}
      {isOpen && (
        <motion.path
          d="M 5.5 5.5 L 14.5 14.5 M 14.5 5.5 L 5.5 14.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </svg>
  );
}

export function FloatingHeader() {
  const { isMenuOpen, isCartOpen, toggleMenu, toggleCart, closeOverlays, shellTheme } = useUi();
  const { totalQuantity } = useCart();

  const headerCardRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useFocusTrap({
    isOpen: isMenuOpen,
    containerRef: headerCardRef,
    onClose: closeOverlays,
    returnFocusRef: menuTriggerRef,
  });

  const isLight = shellTheme.polarity === 'light';

  return (
    <>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            onClick={closeOverlays}
            className="fixed inset-0 z-30 bg-black/28 backdrop-blur-[3px]"
          />
        )}
      </AnimatePresence>

      <header className="pointer-events-none fixed top-[max(0.875rem,env(safe-area-inset-top))] right-0 left-0 z-40 px-[max(0.875rem,env(safe-area-inset-left))] md:top-6 md:px-6">
        <motion.div
          ref={headerCardRef}
          layout
          transition={{ type: 'spring', stiffness: 360, damping: 32, mass: 0.8 }}
          style={{
            background: isMenuOpen
              ? isLight
                ? 'linear-gradient(155deg, rgba(164,174,182,0.72) 0%, rgba(140,148,158,0.68) 100%)'
                : 'linear-gradient(155deg, rgba(64,66,72,0.62) 0%, rgba(28,30,36,0.70) 100%)'
              : isLight
                ? 'rgba(138,148,158,0.38)'
                : 'rgba(26,28,34,0.42)',
            transition:
              'background-color 720ms cubic-bezier(0.45, 0, 0.25, 1), border-color 720ms cubic-bezier(0.45, 0, 0.25, 1), box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`pointer-events-auto mx-auto w-full border shadow-[0_20px_54px_rgba(0,0,0,0.22)] backdrop-blur-[28px] ${
            isMenuOpen
              ? 'max-w-[512px] rounded-[30px] border-white/25'
              : 'max-w-[496px] rounded-[9999px] border-white/20'
          }`}
        >
          <div className="flex min-h-13 items-center justify-between gap-2 px-3 py-1">
            <Link
              to="/"
              onClick={closeOverlays}
              aria-label="PESKY DUST — Home"
              className="inline-flex min-h-11 items-center rounded-pill px-2 transition-opacity hover:opacity-85"
            >
              <BrandLogo variant="lockup" iconSize={30} compactWordmark priority />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                ref={menuTriggerRef}
                type="button"
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
                aria-controls="pd-command-menu"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border transition-all duration-200 active:scale-95 ${
                  isMenuOpen
                    ? isLight
                      ? 'border-transparent bg-[#161719] text-[#f7f6f2]'
                      : 'border-transparent bg-[#121316] text-white shadow-inner'
                    : isLight
                      ? 'border-transparent bg-[#161719] text-[#f7f6f2] hover:bg-[#2a2c31]'
                      : 'border-white/15 bg-[#121316]/90 text-white hover:bg-[#1f2127]'
                }`}
              >
                <DotGridToggleIcon isOpen={isMenuOpen} />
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
                className="relative inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass)] text-fg-primary transition-all duration-200 hover:border-[var(--fg-primary)] active:scale-95"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums-mono absolute -right-1 -bottom-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#121316] px-1 text-[10px] leading-none font-semibold text-white ring-1 ring-white/25">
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
                transition={{ type: 'spring', stiffness: 400, damping: 34, mass: 0.72 }}
                className="pd-admin-scroll max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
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
