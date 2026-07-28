import { useEffect } from 'react';
import profile from '../../data/profile.json';
import { WindowsXpFlag } from '../shared/WindowsXpBrand';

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
        <WindowsXpFlag width={336} className="boot-logo" />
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

      <div className="boot-bottom-right">
        <img
          src="/brand-wordmark.svg"
          alt={`${profile.brand}${profile.brandSuffix}`}
          className="boot-wordmark"
          draggable={false}
        />
      </div>
    </div>
  );
}
