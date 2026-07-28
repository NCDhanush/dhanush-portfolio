import { useCallback, useEffect, useRef, useState } from 'react';

interface UseProximityOptions {
  radius?: number;
}

function easeOutQuad(value: number): number {
  return 1 - (1 - value) * (1 - value);
}

export function useProximity<T extends HTMLElement>({ radius = 220 }: UseProximityOptions = {}) {
  const ref = useRef<T>(null);
  const [proximity, setProximity] = useState(0);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });

  const updateProximity = useCallback(
    (clientX: number, clientY: number) => {
      const element = ref.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const distance = Math.hypot(dx, dy);
      const raw = Math.max(0, Math.min(1, 1 - distance / radius));
      const next = easeOutQuad(raw);

      setProximity(next);

      if (next > 0.01) {
        const angle = Math.atan2(dy, dx);
        const pull = next * 0.35;
        setMagnet({
          x: Math.cos(angle) * pull,
          y: Math.sin(angle) * pull,
        });
      } else {
        setMagnet({ x: 0, y: 0 });
      }
    },
    [radius]
  );

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      updateProximity(event.clientX, event.clientY);
    };

    const handleMouseLeave = () => {
      setProximity(0);
      setMagnet({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [updateProximity]);

  return { ref, proximity, magnet };
}
