import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { getVariantBySku } from '../../data/selectors.ts';
import { useCart } from '../../state/cartStore.tsx';
import { useCms } from '../../state/cmsStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { AmbientNoticePill } from './AmbientNoticePill.tsx';
import { AppFrame } from './AppFrame.tsx';
import { BrandFooter } from './BrandFooter.tsx';
import { CartDrawer } from './CartDrawer.tsx';
import { DemoNoticeModal } from './DemoNoticeModal.tsx';
import { FloatingHeader } from './FloatingHeader.tsx';
import { SiteIndexSrOnly } from './SiteIndexSrOnly.tsx';

export function AppShell() {
  const location = useLocation();
  const { shellTheme, isMenuOpen, closeOverlays } = useUi();
  const { lastAddedSku, totalQuantity } = useCart();
  const { products } = useCms();

  useEffect(() => {
    if (isMenuOpen) {
      closeOverlays();
    }
    // Close transient navigation menu whenever route URL changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  const lastAddedInfo = lastAddedSku ? getVariantBySku(lastAddedSku, products) : undefined;

  return (
    <AppFrame
      polarity={shellTheme.polarity}
      mode={shellTheme.frameMode}
      {...(shellTheme.bgCenter ? { bgCenter: shellTheme.bgCenter } : {})}
      {...(shellTheme.bgEdge ? { bgEdge: shellTheme.bgEdge } : {})}
    >
      <SiteIndexSrOnly />
      <FloatingHeader />

      <div
        id="pd-main-content"
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        <Outlet />
      </div>

      <BrandFooter />

      <AmbientNoticePill />
      <CartDrawer />
      <DemoNoticeModal />

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {lastAddedInfo
          ? `${lastAddedInfo.family.name} (${lastAddedInfo.variant.editionLabel}) in demo bag. Total items: ${totalQuantity}.`
          : ''}
      </div>
    </AppFrame>
  );
}
