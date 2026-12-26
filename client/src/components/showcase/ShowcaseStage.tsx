import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import {
  getFilterSummaries,
  getShowcaseEntriesByFilter,
  isCategoryFilter,
} from '../../data/selectors.ts';
import type { CategoryFilter } from '../../data/types.ts';
import { formatUsd } from '../../lib/format.ts';
import { useCms } from '../../state/cmsStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { FilterBar } from './FilterBar.tsx';
import { PerspectiveTrack } from './PerspectiveTrack.tsx';
import { ShowcaseFooter } from './ShowcaseFooter.tsx';
import { SwipeHintPill } from './SwipeHintPill.tsx';
import { WatermarkTitle } from './WatermarkTitle.tsx';

interface ShowcaseStageProps {
  syncCategoryQuery?: boolean;
  headingText?: string;
  onReplayIntro?: () => void;
}

export function ShowcaseStage({
  syncCategoryQuery = false,
  headingText,
  onReplayIntro,
}: ShowcaseStageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { brand, products, bestSellerSkus } = useCms();
  const { activeCategory, activeOverlay, setActiveCategory, setShellTheme, resetShellTheme } =
    useUi();

  const [activeIndex, setActiveIndex] = useState(0);
  const wheelAccumRef = useRef(0);
  const wheelLastTimeRef = useRef(0);
  const wheelCooldownUntilRef = useRef(0);

  const queryCategory = searchParams.get('category');

  useEffect(() => {
    if (queryCategory && isCategoryFilter(queryCategory) && queryCategory !== activeCategory) {
      setActiveCategory(queryCategory);
      setActiveIndex(0);
    }
  }, [queryCategory, activeCategory, setActiveCategory]);

  const filterSummaries = useMemo(() => getFilterSummaries(products), [products]);
  const entries = useMemo(
    () => getShowcaseEntriesByFilter(activeCategory, products),
    [activeCategory, products],
  );

  const safeIndex = entries.length > 0 ? activeIndex % entries.length : 0;
  const activeEntry = entries[safeIndex] ?? entries[0];
  const activeTheme = activeEntry?.variant.theme;

  useEffect(() => {
    if (!activeTheme) {
      return;
    }
    setShellTheme({
      polarity: activeTheme.polarity,
      bgCenter: activeTheme.bgCenter,
      bgEdge: activeTheme.bgEdge,
      frameMode: 'stage',
    });
  }, [activeTheme, setShellTheme]);

  useEffect(() => {
    return () => resetShellTheme();
  }, [resetShellTheme]);

  const handleSelectFilter = useCallback(
    (nextFilter: CategoryFilter) => {
      setActiveCategory(nextFilter);
      setActiveIndex(0);
      if (syncCategoryQuery) {
        if (nextFilter === 'all') {
          setSearchParams({}, { replace: true });
        } else {
          setSearchParams({ category: nextFilter }, { replace: true });
        }
      }
    },
    [setActiveCategory, setSearchParams, syncCategoryQuery],
  );

  const stepSlide = useCallback(
    (delta: 1 | -1) => {
      if (entries.length <= 1) {
        return;
      }
      setActiveIndex((prev) => ((prev % entries.length) + delta + entries.length) % entries.length);
    },
    [entries.length],
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (activeOverlay !== 'none' || entries.length === 0) {
        return;
      }
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepSlide(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepSlide(-1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setActiveIndex(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setActiveIndex(entries.length - 1);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeOverlay, entries.length, stepSlide]);

  function handleStageWheel(event: React.WheelEvent<HTMLElement>) {
    if (activeOverlay !== 'none' || entries.length <= 1) {
      return;
    }

    // Ignore horizontal wheel/trackpad X drift completely so browsing stays crisp and unidirectional.
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || Math.abs(event.deltaY) < 3) {
      return;
    }

    const now = performance.now();
    if (now < wheelCooldownUntilRef.current) {
      return;
    }

    if (now - wheelLastTimeRef.current > 120) {
      wheelAccumRef.current = 0;
    }
    wheelLastTimeRef.current = now;

    if (wheelAccumRef.current !== 0 && Math.sign(wheelAccumRef.current) !== Math.sign(event.deltaY)) {
      wheelAccumRef.current = 0;
    }
    wheelAccumRef.current += event.deltaY;

    // Balanced threshold & cooldown so scrolling feels responsive while letting the color fade breathe
    if (Math.abs(wheelAccumRef.current) >= 34) {
      const direction: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      wheelCooldownUntilRef.current = now + 220;
      stepSlide(direction);
    }
  }

  if (!activeEntry) {
    return null;
  }

  const activeFilterMeta = filterSummaries.find((item) => item.id === activeCategory);
  const resolvedHeading = headingText ?? `${brand.name} Collection`;
  const isBestSeller = bestSellerSkus.includes(activeEntry.variant.sku);

  return (
    <main
      aria-label="Interactive product showcase"
      onWheel={handleStageWheel}
      className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden overscroll-x-none px-[var(--pd-gutter)] pt-20 pb-5 md:pt-24 md:pb-7 [@media(max-height:520px)]:pt-16 [@media(max-height:520px)]:pb-2"
    >
      <h1 className="sr-only">{resolvedHeading}</h1>
      <p className="sr-only">{brand.tagline}</p>
      <p className="sr-only">{brand.demoNotice}</p>

      <FilterBar
        summaries={filterSummaries}
        activeFilter={activeCategory}
        currentOneBased={safeIndex + 1}
        totalSkus={entries.length}
        activeFamilyCount={activeFilterMeta?.familyCount ?? products.length}
        onSelectFilter={handleSelectFilter}
      />

      <WatermarkTitle text={activeEntry.family.watermark} />

      <PerspectiveTrack
        entries={entries}
        activeIndex={safeIndex}
        onSelectIndex={setActiveIndex}
        onStep={stepSlide}
      />

      <div className="space-y-4">
        <SwipeHintPill />

        <ShowcaseFooter
          activeEntry={activeEntry}
          currentOneBased={safeIndex + 1}
          totalSkus={entries.length}
          isBestSeller={isBestSeller}
          onPrev={() => stepSlide(-1)}
          onNext={() => stepSlide(1)}
          {...(onReplayIntro ? { onReplayIntro } : {})}
        />
      </div>

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        Showing {safeIndex + 1} of {entries.length}: {activeEntry.family.name},{' '}
        {activeEntry.variant.editionLabel} Edition, {formatUsd(activeEntry.variant.priceCents)}.
      </div>
    </main>
  );
}
