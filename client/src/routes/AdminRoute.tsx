import { useEffect, useState } from 'react';
import {
  Database,
  Film,
  Image,
  Package,
  ShieldAlert,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { Link } from 'react-router';
import { AdminAboutTab } from '../components/admin/AdminAboutTab.tsx';
import { AdminBackupTab } from '../components/admin/AdminBackupTab.tsx';
import { AdminBestSellersTab } from '../components/admin/AdminBestSellersTab.tsx';
import { AdminFilmsTab } from '../components/admin/AdminFilmsTab.tsx';
import { AdminProductsTab } from '../components/admin/AdminProductsTab.tsx';
import { AdminSiteTab } from '../components/admin/AdminSiteTab.tsx';
import { useCms } from '../state/cmsStore.tsx';
import { useUi } from '../state/uiStore.tsx';
import { BrandIcon } from '../components/brand/BrandIcon.tsx';

type AdminTabId = 'products' | 'bestsellers' | 'about' | 'films' | 'site' | 'backup';

const ADMIN_TABS: readonly {
  id: AdminTabId;
  label: string;
  Icon: typeof Package;
}[] = [
  { id: 'products', label: 'Products', Icon: Package },
  { id: 'bestsellers', label: 'Best Sellers', Icon: Star },
  { id: 'about', label: 'About Plates', Icon: Image },
  { id: 'films', label: 'Motion Tapes', Icon: Film },
  { id: 'site', label: 'Brand & Contact', Icon: SlidersHorizontal },
  { id: 'backup', label: 'Backup / Reset', Icon: Database },
];

export function AdminRoute() {
  const { setShellTheme, resetShellTheme } = useUi();
  const { products, bestSellerSkus, plates, films } = useCms();
  const [activeTab, setActiveTab] = useState<AdminTabId>('products');
  const [feedback, setFeedback] = useState<string>('');

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#1E2128',
      bgEdge: '#0E1014',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(''), 3500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const tabCount: Record<AdminTabId, number | null> = {
    products: products.length,
    bestsellers: bestSellerSkus.length,
    about: plates.length,
    films: films.length,
    site: null,
    backup: null,
  };

  return (
    <main
      aria-label="Demo Admin CMS"
      className="mx-auto flex h-full min-h-0 w-full max-w-7xl flex-1 flex-col gap-2.5 px-[var(--pd-gutter)] pt-16 pb-3 md:pt-[4.75rem] md:pb-4"
    >
      {/* Top Banner */}
      <header className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#14161b]/95 px-4 py-2.5">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <BrandIcon size={26} decorative rounded="md" />
            <h1 className="font-display text-lg font-bold tracking-[-0.02em] text-fg-primary sm:text-xl">
              Studio Admin CMS
            </h1>
            <span className="tabular-nums-mono inline-flex items-center gap-1 rounded-pill border border-brass/40 bg-brass/12 px-2.5 py-0.5 text-[9px] tracking-[0.14em] text-brass uppercase">
              <ShieldAlert className="h-3 w-3" aria-hidden="true" />
              <span>Demo Only · Local Storage · No Auth</span>
            </span>
          </div>
          <p className="hidden text-[11px] text-fg-secondary sm:block">
            Changes update Showcase, PDP, Bestsellers, Motion Pictures, About us, and Contact live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {feedback && (
            <span
              role="status"
              aria-live="polite"
              className="tabular-nums-mono rounded-pill border border-emerald-500/35 bg-emerald-500/12 px-3 py-1 text-[10px] text-emerald-300"
            >
              {feedback}
            </span>
          )}
          <Link
            to="/shop"
            className="tabular-nums-mono inline-flex min-h-8 items-center rounded-pill border border-white/16 px-3 text-[10px] tracking-[0.12em] text-fg-secondary uppercase hover:border-brass hover:text-brass"
          >
            Storefront →
          </Link>
        </div>
      </header>

      {/* Section Tabs */}
      <nav
        role="tablist"
        aria-label="Admin content sections"
        className="flex flex-wrap gap-1.5"
      >
        {ADMIN_TABS.map(({ id, label, Icon }) => {
          const isSelected = activeTab === id;
          const count = tabCount[id];
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(id)}
              className={`tabular-nums-mono inline-flex min-h-9 items-center gap-1.5 rounded-pill border px-3 text-[10px] tracking-[0.12em] uppercase transition-colors ${
                isSelected
                  ? 'border-transparent bg-fg-primary font-semibold text-[#161719]'
                  : 'border-white/16 bg-white/[0.03] text-fg-secondary hover:border-brass hover:text-fg-primary'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
              {count !== null && (
                <span className={isSelected ? 'text-[#555]' : 'text-brass'}>({count})</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Active Workspace Pane (scrolls internally inside 100dvh outer frame) */}
      <div role="tabpanel" className="min-h-0 flex-1 overflow-hidden">
        {activeTab === 'products' && <AdminProductsTab onFeedback={setFeedback} />}
        {activeTab === 'bestsellers' && <AdminBestSellersTab onFeedback={setFeedback} />}
        {activeTab === 'about' && <AdminAboutTab onFeedback={setFeedback} />}
        {activeTab === 'films' && <AdminFilmsTab onFeedback={setFeedback} />}
        {activeTab === 'site' && <AdminSiteTab onFeedback={setFeedback} />}
        {activeTab === 'backup' && <AdminBackupTab onFeedback={setFeedback} />}
      </div>
    </main>
  );
}
