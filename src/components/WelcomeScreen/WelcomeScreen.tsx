import { useEffect, useState } from 'react';

interface WelcomeScreenProps {
  onComplete: () => void;
}

const WELCOME_HOLD_MS = 2200;
const WELCOME_FADE_MS = 700;

export function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setVisible(true), 30);
    const exitTimer = window.setTimeout(() => setExiting(true), WELCOME_HOLD_MS);
    const doneTimer = window.setTimeout(onComplete, WELCOME_HOLD_MS + WELCOME_FADE_MS);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      id="welcome-screen"
      className={[
        visible && !exiting ? 'welcome-screen--visible' : '',
        exiting ? 'welcome-screen--exit' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-live="polite"
      aria-label="Welcome"
    >
      <div className="welcome-inner" aria-hidden />
      <div className="welcome-message">
        <span className="welcome-text">welcome</span>
      </div>
    </div>
  );
}
