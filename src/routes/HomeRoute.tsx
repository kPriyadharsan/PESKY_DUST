import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HorizonIntro } from '../components/intro/HorizonIntro.tsx';
import { ShowcaseStage } from '../components/showcase/ShowcaseStage.tsx';
import { BRAND } from '../lib/brand.ts';
import { useUi } from '../state/uiStore.tsx';

export const INTRO_SESSION_KEY = 'pd_intro_seen';

function readIntroSeen(): boolean {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) {
      return false;
    }
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function writeIntroSeen(seen: boolean): void {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) {
      return;
    }
    if (seen) {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } else {
      window.sessionStorage.removeItem(INTRO_SESSION_KEY);
    }
  } catch {
    // Ignore storage restrictions safely.
  }
}

export function HomeRoute() {
  const prefersReducedMotion = useReducedMotion();
  const { setShellTheme } = useUi();
  const [introCompleted, setIntroCompleted] = useState<boolean>(() => readIntroSeen());

  useEffect(() => {
    if (!introCompleted) {
      setShellTheme({
        polarity: 'light',
        bgCenter: '#F1ECE2',
        bgEdge: '#D3C9B8',
        frameMode: 'stage',
      });
    }
  }, [introCompleted, setShellTheme]);

  function handleEnterShowcase() {
    writeIntroSeen(true);
    setIntroCompleted(true);
  }

  function handleReplayIntro() {
    writeIntroSeen(false);
    setIntroCompleted(false);
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {!introCompleted ? (
        <motion.div
          key="horizon-intro"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
          transition={
            prefersReducedMotion ? { duration: 0.1 } : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex min-h-0 flex-1 flex-col"
        >
          <HorizonIntro onEnter={handleEnterShowcase} />
          <p className="sr-only">{BRAND.demoNotice}</p>
        </motion.div>
      ) : (
        <motion.div
          key="showcase-stage"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={
            prefersReducedMotion ? { duration: 0.1 } : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex min-h-0 flex-1 flex-col"
        >
          <ShowcaseStage headingText={BRAND.name} onReplayIntro={handleReplayIntro} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
