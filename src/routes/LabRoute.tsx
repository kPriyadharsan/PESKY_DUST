import { useEffect } from 'react';
import { AcousticBench } from '../components/lab/AcousticBench.tsx';
import { BenchTerminal } from '../components/lab/BenchTerminal.tsx';
import { ColorwayMixer } from '../components/lab/ColorwayMixer.tsx';
import { LabHero } from '../components/lab/LabHero.tsx';
import { PatinaSimulator } from '../components/lab/PatinaSimulator.tsx';
import { useUi } from '../state/uiStore.tsx';

export function LabRoute() {
  const { setShellTheme, resetShellTheme } = useUi();

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#1E2127',
      bgEdge: '#121316',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  return (
    <main aria-label="Studio Lab" className="mx-auto w-full max-w-6xl px-[var(--pd-gutter)] pt-24 pb-20 md:pt-28">
      <LabHero />

      <div className="space-y-8">
        <ColorwayMixer />
        <PatinaSimulator />
        <AcousticBench />
        <BenchTerminal />
      </div>
    </main>
  );
}
