import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioGraphRefs {
  context: AudioContext;
  oscillator: OscillatorNode;
  subOscillator: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  analyser: AnalyserNode;
}

export function AcousticBench() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [frequency, setFrequency] = useState(220);
  const [warmth, setWarmth] = useState(920);
  const [statusNote, setStatusNote] = useState('Idle · Press Start Tone to enable Web Audio.');

  const graphRef = useRef<AudioGraphRefs | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const drawIdleTrace = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext?.('2d');
    if (!ctx) {
      return;
    }
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#121418';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(184,147,94,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 2) {
      const y = height / 2 + Math.sin((x / width) * Math.PI * 4) * (height * 0.08);
      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }, []);

  const stopAudio = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const graph = graphRef.current;
    if (graph) {
      try {
        graph.gain.gain.setTargetAtTime(0, graph.context.currentTime, 0.03);
        graph.oscillator.stop(graph.context.currentTime + 0.08);
        graph.subOscillator.stop(graph.context.currentTime + 0.08);
        void graph.context.close();
      } catch {
        // Ignore already-stopped audio nodes safely.
      }
      graphRef.current = null;
    }
    setIsPlaying(false);
    setStatusNote('Muted · Oscilloscope idle.');
    drawIdleTrace();
  }, [drawIdleTrace]);

  useEffect(() => {
    drawIdleTrace();
    return () => {
      stopAudio();
    };
  }, [drawIdleTrace, stopAudio]);

  useEffect(() => {
    const graph = graphRef.current;
    if (!graph) {
      return;
    }
    try {
      const now = graph.context.currentTime;
      graph.oscillator.frequency.setTargetAtTime(frequency, now, 0.03);
      graph.subOscillator.frequency.setTargetAtTime(frequency * 0.5, now, 0.03);
      graph.filter.frequency.setTargetAtTime(warmth, now, 0.03);
    } catch {
      // Safe fallback in restricted audio environments.
    }
  }, [frequency, warmth]);

  function startAudio() {
    if (isPlaying) {
      return;
    }

    const AudioCtxCtor =
      typeof window !== 'undefined'
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        : undefined;

    if (!AudioCtxCtor) {
      setStatusNote('Simulated mode · Web Audio API unavailable in this environment.');
      setIsPlaying(true);
      return;
    }

    try {
      const context = new AudioCtxCtor();
      const oscillator = context.createOscillator();
      const subOscillator = context.createOscillator();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      const analyser = context.createAnalyser();

      oscillator.type = 'triangle';
      oscillator.frequency.value = frequency;

      subOscillator.type = 'sine';
      subOscillator.frequency.value = frequency * 0.5;

      filter.type = 'lowpass';
      filter.frequency.value = warmth;
      filter.Q.value = 1.4;

      gain.gain.value = 0.001;
      analyser.fftSize = 512;

      oscillator.connect(filter);
      subOscillator.connect(filter);
      filter.connect(gain);
      gain.connect(analyser);
      analyser.connect(context.destination);

      oscillator.start();
      subOscillator.start();
      gain.gain.setTargetAtTime(0.08, context.currentTime, 0.06);

      graphRef.current = { context, oscillator, subOscillator, filter, gain, analyser };
      setIsPlaying(true);
      setStatusNote(`Active · ${frequency} Hz harmonic through ${warmth} Hz low-pass filter.`);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const renderWave = () => {
        const canvas = canvasRef.current;
        const activeGraph = graphRef.current;
        if (!canvas || !activeGraph) {
          return;
        }
        const ctx = canvas.getContext?.('2d');
        if (!ctx) {
          return;
        }
        activeGraph.analyser.getByteTimeDomainData(data);
        const { width, height } = canvas;
        ctx.fillStyle = '#121418';
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();

        ctx.strokeStyle = '#B8935E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const slice = width / data.length;
        for (let i = 0; i < data.length; i += 1) {
          const v = (data[i] ?? 128) / 128;
          const y = (v * height) / 2;
          const x = i * slice;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        rafRef.current = requestAnimationFrame(renderWave);
      };
      rafRef.current = requestAnimationFrame(renderWave);
    } catch {
      setStatusNote('Audio playback blocked by browser policy.');
      setIsPlaying(false);
    }
  }

  return (
    <section
      id="tool-acoustic"
      aria-labelledby="tool-acoustic-heading"
      className="pd-admin-scroll max-h-[calc(100dvh-10.5rem)] scroll-mt-24 overflow-y-auto rounded-card border border-[var(--border-hairline)] bg-[#191c21]/90 p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="tabular-nums-mono text-[11px] tracking-[0.2em] text-brass uppercase">
            Instrument 04
          </p>
          <h2 id="tool-acoustic-heading" className="mt-1 font-display text-2xl font-bold text-fg-primary sm:text-3xl">
            Acoustic Bench
          </h2>
        </div>
        <p className="tabular-nums-mono text-[11px] tracking-[0.14em] text-fg-muted uppercase">
          Web Audio API · User-Triggered
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#121418]">
            <canvas
              ref={canvasRef}
              width={640}
              height={200}
              aria-label="Live oscilloscope waveform display"
              className="block h-[170px] w-full sm:h-[200px]"
            />
          </div>
          <p
            data-testid="acoustic-status"
            aria-live="polite"
            className="tabular-nums-mono text-xs text-fg-secondary"
          >
            {statusNote}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="acoustic-freq" className="tabular-nums-mono tracking-[0.14em] text-fg-secondary uppercase">
                  Fundamental Tone
                </label>
                <span className="tabular-nums-mono font-semibold text-brass">{frequency} Hz</span>
              </div>
              <input
                id="acoustic-freq"
                type="range"
                min={110}
                max={440}
                step={2}
                value={frequency}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setFrequency(next);
                  if (isPlaying) {
                    setStatusNote(`Active · ${next} Hz harmonic through ${warmth} Hz low-pass filter.`);
                  }
                }}
                className="h-2 w-full cursor-pointer accent-[#B8935E]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="acoustic-warmth" className="tabular-nums-mono tracking-[0.14em] text-fg-secondary uppercase">
                  Filter Warmth
                </label>
                <span className="tabular-nums-mono font-semibold text-brass">{warmth} Hz</span>
              </div>
              <input
                id="acoustic-warmth"
                type="range"
                min={280}
                max={2400}
                step={20}
                value={warmth}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setWarmth(next);
                  if (isPlaying) {
                    setStatusNote(`Active · ${frequency} Hz harmonic through ${next} Hz low-pass filter.`);
                  }
                }}
                className="h-2 w-full cursor-pointer accent-[#B8935E]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startAudio}
              disabled={isPlaying}
              className="inline-flex min-h-12 items-center gap-2 rounded-pill bg-brass px-5 text-xs font-semibold tracking-[0.14em] text-[#161719] uppercase transition-colors hover:bg-brass-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Start Tone</span>
            </button>

            <button
              type="button"
              onClick={stopAudio}
              className="inline-flex min-h-12 items-center gap-2 rounded-pill border border-[var(--border-pill)] bg-[#14161a] px-5 text-xs font-semibold tracking-[0.14em] text-fg-primary uppercase transition-colors hover:border-fg-primary"
            >
              <VolumeX className="h-4 w-4" aria-hidden="true" />
              <span>Mute / Stop</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
