import { useEffect, useState } from 'react';
import { XpBrandBlock } from '../shared/WindowsXpBrand';

interface ShutdownScreenProps {
  onComplete: () => void;
}

const SHUTDOWN_MESSAGE_DELAY_MS = 1350;
const SHUTDOWN_DURATION_MS = 3600;

export function ShutdownScreen({ onComplete }: ShutdownScreenProps) {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    document.body.classList.add('screen-shutdown-active');

    const messageTimer = window.setTimeout(() => setShowMessage(true), SHUTDOWN_MESSAGE_DELAY_MS);
    const doneTimer = window.setTimeout(onComplete, SHUTDOWN_DURATION_MS);

    return () => {
      window.clearTimeout(messageTimer);
      window.clearTimeout(doneTimer);
      document.body.classList.remove('screen-shutdown-active');
    };
  }, [onComplete]);

  return (
    <div id="shutdown-screen" className="shutdown-screen shutdown-screen--visible" aria-live="polite">
      <div className="shutdown-inner" aria-hidden />
      <div className="shutdown-content">
        <XpBrandBlock flagWidth={110} />
        <p className={`shutdown-message ${showMessage ? 'shutdown-message--visible' : ''}`}>
          Portfolio is shutting down...
        </p>
      </div>
    </div>
  );
}
