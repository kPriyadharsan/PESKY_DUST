import { useEffect } from 'react';
import { SpecimenBinder } from '../components/about/SpecimenBinder.tsx';
import { useCms } from '../state/cmsStore.tsx';
import { useUi } from '../state/uiStore.tsx';

export function AboutRoute() {
  const { plates } = useCms();
  const { setShellTheme, resetShellTheme } = useUi();

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#2B2019',
      bgEdge: '#140F0B',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  return (
    <main aria-label="Material Archive" className="flex min-h-0 flex-1 flex-col">
      <SpecimenBinder plates={plates} />
    </main>
  );
}
