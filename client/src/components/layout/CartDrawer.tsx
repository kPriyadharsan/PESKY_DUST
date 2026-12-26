import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router';
import type { CartItem } from '../../data/types.ts';
import { useFocusTrap } from '../../lib/focusTrap.ts';
import { formatUsd } from '../../lib/format.ts';
import { useCart } from '../../state/cartStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { BrandLogo } from '../brand/BrandLogo.tsx';
import { ProductVisual } from '../ui/ProductVisual.tsx';

interface SimulatedOrderSummary {
  itemCount: number;
  subtotalCents: number;
  lines: readonly CartItem[];
}

export function CartDrawer() {
  const { isCartOpen, closeOverlays, openDemoNotice } = useUi();
  const {
    items,
    totalQuantity,
    subtotalCents,
    freeShippingThresholdCents,
    freeShippingRemainingCents,
    freeShippingProgress,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);
  const [simulatedOrder, setSimulatedOrder] = useState<SimulatedOrderSummary | null>(null);

  useFocusTrap({
    isOpen: isCartOpen,
    containerRef: drawerRef,
    onClose: closeOverlays,
  });

  useEffect(() => {
    if (!isCartOpen) {
      setSimulatedOrder(null);
    }
  }, [isCartOpen]);

  useEffect(() => {
    if (items.length > 0 && simulatedOrder) {
      setSimulatedOrder(null);
    }
  }, [items.length, simulatedOrder]);

  function handleSimulateCheckout() {
    if (items.length === 0) {
      return;
    }
    setSimulatedOrder({
      itemCount: totalQuantity,
      subtotalCents,
      lines: [...items],
    });
    clearCart();
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" data-polarity="dark">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            onClick={closeOverlays}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            ref={drawerRef}
            id="pd-cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pd-cart-drawer-title"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full flex-col border-l border-white/14 bg-[#17191d] text-[#f7f6f2] shadow-2xl sm:w-[380px] lg:w-[420px]"
          >
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5 [@media(max-height:520px)]:py-2.5">
              <div>
                <div className="flex items-center gap-2">
                  <h2
                    id="pd-cart-drawer-title"
                    className="font-display text-base font-bold tracking-[0.1em] uppercase"
                  >
                    Demo Bag
                  </h2>
                  <span className="tabular-nums-mono rounded-pill border border-white/18 px-2 py-0.5 text-[11px] text-[#f7f6f2]/80">
                    {totalQuantity}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#f7f6f2]/55">
                  Fictional demo — no real orders or payments
                </p>
              </div>

              <button
                type="button"
                onClick={closeOverlays}
                aria-label="Close demo bag"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/14 text-[#f7f6f2]/80 transition-colors hover:border-white/40 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {simulatedOrder ? (
              <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-pill border border-brass/40 bg-brass/12 px-3 py-1 text-xs font-medium text-brass">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Demo Order Simulated</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] uppercase">
                    Simulation Complete
                  </h3>

                  <p className="text-sm leading-relaxed text-[#f7f6f2]/76">
                    This simulated confirmation demonstrates the end of the fictional bag workflow.
                    No order was placed, no payment information was requested or charged, and no
                    data left your browser.
                  </p>

                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                    <div className="tabular-nums-mono flex items-center justify-between text-xs text-[#f7f6f2]/60 uppercase">
                      <span>Simulated Summary ({simulatedOrder.itemCount})</span>
                      <span>{formatUsd(simulatedOrder.subtotalCents)}</span>
                    </div>
                    <ul className="mt-3 space-y-2 border-t border-white/10 pt-3 text-xs">
                      {simulatedOrder.lines.map((line) => (
                        <li key={line.sku} className="flex items-center justify-between gap-2">
                          <span className="truncate text-[#f7f6f2]/85">
                            {line.quantity}× {line.name} ({line.editionLabel})
                          </span>
                          <span className="tabular-nums-mono shrink-0 text-[#f7f6f2]/70">
                            {formatUsd(line.lineTotalCents)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSimulatedOrder(null);
                      closeOverlays();
                    }}
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-pill bg-brass px-6 text-sm font-semibold text-[#161719] transition-colors hover:bg-brass-hover"
                  >
                    Continue Exploring
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <BrandLogo
                  variant="full"
                  className="h-32 w-32 rounded-[22px]"
                />
                <h3 className="mt-5 font-display text-lg font-semibold uppercase">
                  Your demo bag is empty
                </h3>
                <p className="mt-2 max-w-[30ch] text-xs leading-relaxed text-[#f7f6f2]/65">
                  Select any piece from the collection to preview variant pricing, local persistence,
                  and simulated checkout.
                </p>
                <Link
                  to="/shop"
                  onClick={closeOverlays}
                  className="mt-6 inline-flex min-h-11 items-center rounded-pill bg-[#f7f6f2] px-6 text-xs font-semibold tracking-[0.08em] text-[#161719] uppercase transition-opacity hover:opacity-90"
                >
                  Explore Collection
                </Link>
              </div>
            ) : (
              <>
                <div className="border-b border-white/10 bg-white/[0.02] px-5 py-3">
                  <div className="flex items-center justify-between text-[11px] text-[#f7f6f2]/72">
                    <span>
                      {freeShippingRemainingCents === 0
                        ? 'Illustrative demo complimentary shipping unlocked'
                        : `${formatUsd(freeShippingRemainingCents)} from illustrative ${formatUsd(
                            freeShippingThresholdCents,
                          )} demo shipping tier`}
                    </span>
                    <span className="tabular-nums-mono text-[10px] text-[#f7f6f2]/50">
                      {Math.round(freeShippingProgress * 100)}%
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-brass transition-all duration-300"
                      style={{ width: `${Math.round(freeShippingProgress * 100)}%` }}
                    />
                  </div>
                </div>

                <ul className="flex-1 divide-y divide-white/10 overflow-y-auto px-5">
                  {items.map((item) => (
                    <li key={item.sku} className="py-4">
                      <div className="flex gap-3.5">
                        <ProductVisual
                          src={item.thumbnail}
                          alt={item.thumbnailAlt}
                          swatchHex={item.swatchHex}
                          overline={item.overline}
                          sku={item.sku}
                          size="thumb"
                          className="h-16 w-16 shrink-0"
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/shop/${item.slug}?variant=${item.variantId}`}
                              onClick={closeOverlays}
                              className="truncate text-sm font-semibold text-[#f7f6f2] hover:underline"
                            >
                              {item.name}
                            </Link>
                            <span className="tabular-nums-mono shrink-0 text-sm font-medium">
                              {formatUsd(item.lineTotalCents)}
                            </span>
                          </div>

                          <div className="mt-0.5 flex items-center gap-2 text-xs text-[#f7f6f2]/65">
                            <span className="font-serif text-sm italic">{item.editionLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums-mono text-[11px] text-[#f7f6f2]/45">
                              {item.sku}
                            </span>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-pill border border-white/16 bg-white/[0.03]">
                              <button
                                type="button"
                                onClick={() => decrementItem(item.sku)}
                                aria-label={`Decrease quantity of ${item.name} ${item.editionLabel}`}
                                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-l-pill text-[#f7f6f2]/80 transition-colors hover:text-white"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span
                                aria-label={`Quantity for ${item.name} ${item.editionLabel}`}
                                className="tabular-nums-mono min-w-7 text-center text-xs font-medium"
                              >
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => incrementItem(item.sku)}
                                aria-label={`Increase quantity of ${item.name} ${item.editionLabel}`}
                                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-r-pill text-[#f7f6f2]/80 transition-colors hover:text-white"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.sku)}
                              aria-label={`Remove ${item.name} ${item.editionLabel} from demo bag`}
                              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-[#f7f6f2]/55 transition-colors hover:bg-white/8 hover:text-white"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3 border-t border-white/14 bg-[#14161a] px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] [@media(max-height:520px)]:space-y-2 [@media(max-height:520px)]:py-2.5">
                  <div className="flex items-center justify-between text-xs text-[#f7f6f2]/65">
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex min-h-9 items-center underline-offset-4 hover:text-white hover:underline"
                    >
                      Clear bag
                    </button>
                    <button
                      type="button"
                      onClick={openDemoNotice}
                      className="inline-flex min-h-9 items-center underline-offset-4 hover:text-white hover:underline"
                    >
                      Demo terms
                    </button>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <span className="text-xs tracking-[0.12em] text-[#f7f6f2]/70 uppercase">
                      Subtotal (Illustrative USD)
                    </span>
                    <span className="tabular-nums-mono text-lg font-semibold">
                      {formatUsd(subtotalCents)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleSimulateCheckout}
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-pill bg-brass px-6 text-sm font-semibold text-[#161719] transition-colors hover:bg-brass-hover"
                  >
                    Simulate Demo Order
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
