import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface WatermarkTitleProps {
  text: string;
}

export function WatermarkTitle({ text }: WatermarkTitleProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[44%] flex -translate-y-1/2 items-center justify-center overflow-hidden px-4 select-none"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={text}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={
            prefersReducedMotion ? { duration: 0.1 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
          }
          className="text-center font-display text-[clamp(3.25rem,14.5vw,12.75rem)] leading-[0.86] font-bold tracking-[-0.03em] whitespace-nowrap text-[var(--watermark-color)] uppercase"
        >
          {text}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
