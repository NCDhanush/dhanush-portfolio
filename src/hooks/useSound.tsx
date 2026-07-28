import { useState, useCallback, createContext, useContext, useRef, type ReactNode } from 'react';

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (type: 'click' | 'open' | 'close' | 'startup' | 'error') => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

function playTone(
  ctx: AudioContext,
  frequency: number,
  duration: number,
  volume = 0.08
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.value = frequency;
  osc.type = 'square';
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

const SOUND_PROFILES: Record<string, { freq: number; duration: number }[]> = {
  click: [{ freq: 800, duration: 0.05 }],
  open: [
    { freq: 600, duration: 0.08 },
    { freq: 900, duration: 0.1 },
  ],
  close: [
    { freq: 900, duration: 0.06 },
    { freq: 500, duration: 0.1 },
  ],
  startup: [
    { freq: 400, duration: 0.15 },
    { freq: 600, duration: 0.15 },
    { freq: 800, duration: 0.2 },
  ],
  error: [
    { freq: 200, duration: 0.15 },
    { freq: 150, duration: 0.2 },
  ],
};

export function SoundProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    return audioCtxRef.current;
  }, []);

  const toggleSound = useCallback(() => setSoundEnabled((v) => !v), []);

  const playSound = useCallback(
    (type: 'click' | 'open' | 'close' | 'startup' | 'error') => {
      if (!soundEnabled) return;
      try {
        const ctx = getCtx();
        const profile = SOUND_PROFILES[type] ?? SOUND_PROFILES.click;
        let delay = 0;
        for (const tone of profile) {
          setTimeout(() => playTone(ctx, tone.freq, tone.duration), delay * 1000);
          delay += tone.duration * 0.8;
        }
      } catch {
        // Audio not available
      }
    },
    [soundEnabled, getCtx]
  );

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound, playSound }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be used within SoundProvider');
  return ctx;
}
