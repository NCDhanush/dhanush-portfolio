import { useEffect } from 'react';
import { XpBrandBlock } from '../shared/WindowsXpBrand';

interface BootScreenProps {
  onComplete: () => void;
}

const BOOT_DURATION_MS = 5000;

export function BootScreen({ onComplete }: BootScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, BOOT_DURATION_MS);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div id="boot-screen">
      <div className="boot-loading-container">
        <XpBrandBlock flagWidth={120} variant="boot" />
        <div className="boot-progress-container" aria-hidden>
          <div className="boot-box" />
          <div className="boot-box" />
          <div className="boot-box" />
        </div>
      </div>

      <div className="boot-bottom-left">
        For the best experience
        <br />
        Enter Full Screen (F11)
      </div>
    </div>
  );
}
