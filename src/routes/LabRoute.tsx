import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AcousticBench } from '../components/lab/AcousticBench.tsx';
import { BenchTerminal } from '../components/lab/BenchTerminal.tsx';
import { BestSellersPanel } from '../components/lab/BestSellersPanel.tsx';
import { ColorwayMixer } from '../components/lab/ColorwayMixer.tsx';
import { LabHero, type LabToolId } from '../components/lab/LabHero.tsx';
import { PatinaSimulator } from '../components/lab/PatinaSimulator.tsx';
import { RetroWorkstation } from '../components/lab/RetroWorkstation.tsx';
import { useUi } from '../state/uiStore.tsx';

export function LabRoute() {
  const prefersReducedMotion = useReducedMotion();
  const { setShellTheme, resetShellTheme } = useUi();
  const [showWorkstation, setShowWorkstation] = useState(true);
  const [activeTool, setActiveTool] = useState<LabToolId>('rankings');

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#332117',
      bgEdge: '#170F0B',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  function handleSelectTool(tool: LabToolId) {
    setShowWorkstation(false);
    setActiveTool(tool);
  }

  return (
    <main
      aria-label="Studio Lab"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-2 px-[var(--pd-gutter)] pt-16 pb-3 sm:gap-3 md:pt-[4.75rem] md:pb-5"
    >
      <LabHero
        activeTool={activeTool}
        showWorkstation={showWorkstation}
        onSelectTool={handleSelectTool}
        onToggleWorkstation={() => setShowWorkstation(true)}
      />

      <div className="my-auto w-full">
        <AnimatePresence mode="wait" initial={false}>
          {showWorkstation ? (
            <motion.div
              key="retro-workstation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
              transition={
                prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <RetroWorkstation onPowerOn={() => handleSelectTool('rankings')} />
            </motion.div>
          ) : (
            <motion.div
              key={activeTool}
              role="tabpanel"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={
                prefersReducedMotion ? { duration: 0.08 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {activeTool === 'rankings' && <BestSellersPanel />}
              {activeTool === 'mixer' && <ColorwayMixer />}
              {activeTool === 'patina' && <PatinaSimulator />}
              {activeTool === 'acoustic' && <AcousticBench />}
              {activeTool === 'terminal' && <BenchTerminal />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="tabular-nums-mono hidden border-t border-white/10 pt-2.5 text-[10px] tracking-[0.18em] text-[#F5EFE6]/50 uppercase sm:block">
        {showWorkstation
          ? 'Press the power button or select modules 01–05 above to inspect live best sellers & instruments'
          : 'Live data synced from Demo Admin · Local client-side workbench only'}
      </p>
    </main>
  );
}
