import { useEffect, useRef, useState } from 'react';

function formatClock(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

interface SystemTrayProps {
  soundEnabled: boolean;
  crtEnabled: boolean;
  onToggleSound: () => void;
  onToggleCrt: () => void;
  onShowWelcome: () => void;
  onQuickStart: () => void;
  onOpenChat: () => void;
}

export function SystemTray({
  soundEnabled,
  crtEnabled,
  onToggleSound,
  onToggleCrt,
  onShowWelcome,
  onQuickStart,
  onOpenChat,
}: SystemTrayProps) {
  const [time, setTime] = useState(formatClock(new Date()));
  const [overflowOpen, setOverflowOpen] = useState(false);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const clusterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => setTime(formatClock(new Date())), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const closePanels = (event: MouseEvent) => {
      if (!clusterRef.current?.contains(event.target as Node)) {
        setOverflowOpen(false);
        setVolumeOpen(false);
      }
    };
    document.addEventListener('click', closePanels);
    return () => document.removeEventListener('click', closePanels);
  }, []);

  return (
    <div className="taskbar-tray-cluster" ref={clusterRef}>
      <div
        id="tray-overflow"
        className={`tray-overflow ${overflowOpen ? 'is-expanded' : ''}`}
        aria-hidden={!overflowOpen}
      >
        <img
          src="/icons/tray/messenger.webp"
          alt=""
          className="tray-icon tray-messenger-icon"
          role="button"
          tabIndex={overflowOpen ? 0 : -1}
          title="Chat with Dhanush"
          onClick={(event) => {
            event.stopPropagation();
            onOpenChat();
            setOverflowOpen(false);
          }}
          draggable={false}
        />
        <img
          src={crtEnabled ? '/icons/tray/crt-on.webp' : '/icons/tray/crt-off.webp'}
          alt=""
          className="tray-icon tray-crt-icon"
          role="button"
          tabIndex={overflowOpen ? 0 : -1}
          title={crtEnabled ? 'Turn CRT effect off' : 'Turn CRT effect on'}
          aria-pressed={crtEnabled}
          onClick={(event) => {
            event.stopPropagation();
            onToggleCrt();
          }}
          draggable={false}
        />
      </div>

      <div className={`system-tray ${overflowOpen ? 'is-tray-expanded' : ''}`}>
        <img src="/icons/tray/tray-bg.webp" alt="" className="system-tray-bg" aria-hidden />
        <div className="tray-content">
          <button
            type="button"
            className={`tray-chevron ${overflowOpen ? 'is-expanded' : ''}`}
            aria-label="Show hidden icons"
            aria-expanded={overflowOpen}
            aria-controls="tray-overflow"
            onClick={(event) => {
              event.stopPropagation();
              setOverflowOpen((open) => !open);
              setVolumeOpen(false);
            }}
          />
          <div className="tray-icons" id="tray-icons">
            <img
              src="/icons/tray/welcome.webp"
              alt=""
              className="tray-icon tray-welcome-icon"
              role="button"
              tabIndex={0}
              title="Show welcome message"
              onClick={(event) => {
                event.stopPropagation();
                onShowWelcome();
              }}
              draggable={false}
            />
            <img
              src={soundEnabled ? '/icons/tray/volume.webp' : '/icons/tray/volume-muted.webp'}
              alt=""
              className="tray-icon tray-volume-icon"
              role="button"
              tabIndex={0}
              title="Adjust volume"
              aria-expanded={volumeOpen}
              aria-haspopup="dialog"
              onClick={(event) => {
                event.stopPropagation();
                setVolumeOpen((open) => !open);
                setOverflowOpen(false);
              }}
              draggable={false}
            />
            <img
              src="/icons/tray/quickstart.webp"
              alt=""
              className="tray-icon tray-quickstart-icon"
              role="button"
              tabIndex={0}
              title="Quick Start — open About Me and My Projects"
              onClick={(event) => {
                event.stopPropagation();
                onQuickStart();
              }}
              draggable={false}
            />
          </div>
          <div className="tray-time" aria-live="polite">
            {time}
          </div>
        </div>
      </div>

      {volumeOpen && (
        <div className="volume-tray-flyout" role="dialog" aria-label="Volume" onClick={(e) => e.stopPropagation()}>
          <div className="volume-tray-stack">
            <div className="volume-tray-heading">Volume</div>
            <label className="volume-tray-mute">
              <input
                type="checkbox"
                checked={!soundEnabled}
                onChange={() => onToggleSound()}
              />
              <span>Mute</span>
            </label>
            <div className="volume-tray-track field-row">
              <div className="is-vertical">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={soundEnabled ? 80 : 0}
                  onChange={(event) => {
                    const enabled = Number(event.target.value) > 0;
                    if (enabled !== soundEnabled) onToggleSound();
                  }}
                  aria-label="Volume level"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
