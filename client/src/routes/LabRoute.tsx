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
      bgCenter: '#3D2719',
      bgEdge: '#1E140E',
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
      className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col justify-between gap-2 px-[var(--pd-gutter)] pt-20 pb-4 md:pt-24 md:pb-6 [@media(max-height:520px)]:gap-1 [@media(max-height:520px)]:pt-16 [@media(max-height:520px)]:pb-2"
    >
      <LabHero
        activeTool={activeTool}
        showWorkstation={showWorkstation}
        onSelectTool={handleSelectTool}
        onToggleWorkstation={() => setShowWorkstation(true)}
      />

      <div className="my-auto flex w-full flex-col items-center justify-center">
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
              className="flex w-full flex-col items-center"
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
              className="w-full"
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

      {showWorkstation ? (
        <div className="flex flex-wrap items-center justify-center gap-2 pb-1">
          <button
            type="button"
            onClick={() => handleSelectTool('rankings')}
            className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-white/12 bg-black/30 px-5 text-xs font-medium text-[#F5EFE6]/85 backdrop-blur-md transition-colors hover:border-[#F59247] hover:text-white"
          >
            <span>Press the power button, or open modules.</span>
          </button>
        </div>
      ) : (
        <p className="tabular-nums-mono hidden border-t border-white/10 pt-2.5 text-[10px] tracking-[0.18em] text-[#F5EFE6]/50 uppercase sm:block">
          Live data synced from Demo Admin · Local client-side workbench only
        </p>
      )}
    </main>
  );
}
