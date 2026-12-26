import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AcousticBench } from '../components/lab/AcousticBench.tsx';
import { BenchTerminal } from '../components/lab/BenchTerminal.tsx';
import { ColorwayMixer } from '../components/lab/ColorwayMixer.tsx';
import { LabHero, type LabToolId } from '../components/lab/LabHero.tsx';
import { PatinaSimulator } from '../components/lab/PatinaSimulator.tsx';
import { useUi } from '../state/uiStore.tsx';

export function LabRoute() {
  const prefersReducedMotion = useReducedMotion();
  const { setShellTheme, resetShellTheme } = useUi();
  const [activeTool, setActiveTool] = useState<LabToolId>('mixer');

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
    <main
      aria-label="Studio Lab"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-3 px-[var(--pd-gutter)] pt-16 pb-4 md:pt-[4.75rem] md:pb-5"
    >
      <LabHero activeTool={activeTool} onSelectTool={setActiveTool} />

      <div className="my-auto w-full">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTool}
            role="tabpanel"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={
              prefersReducedMotion ? { duration: 0.08 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {activeTool === 'mixer' && <ColorwayMixer />}
            {activeTool === 'patina' && <PatinaSimulator />}
            {activeTool === 'acoustic' && <AcousticBench />}
            {activeTool === 'terminal' && <BenchTerminal />}
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="tabular-nums-mono hidden border-t border-[var(--border-hairline)] pt-3 text-[10px] tracking-[0.18em] text-fg-muted uppercase sm:block">
        Client-side browser experiments · No external requests · Select tabs 01–04 above to switch instruments
      </p>
    </main>
  );
}
