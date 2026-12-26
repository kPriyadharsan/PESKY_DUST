import { useEffect } from 'react';
import { SpecimenBinder } from '../components/about/SpecimenBinder.tsx';
import { SPECIMEN_PLATES } from '../data/plates.ts';
import { useUi } from '../state/uiStore.tsx';

export function AboutRoute() {
  const { setShellTheme, resetShellTheme } = useUi();

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#20242A',
      bgEdge: '#131518',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  return (
    <main aria-label="Material Archive" className="flex flex-1 flex-col">
      <SpecimenBinder plates={SPECIMEN_PLATES} />
    </main>
  );
}
