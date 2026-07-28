import { useState, useRef, useCallback } from 'react';
import type { DesktopIcon as DesktopIconType } from '../../types';
import { AppIcon } from './AppIcon';

interface DesktopIconProps {
  icon: DesktopIconType;
  onOpen: () => void;
}

export function DesktopIcon({ icon, onOpen }: DesktopIconProps) {
  const [selected, setSelected] = useState(false);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = useCallback(() => {
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
      onOpen();
      setSelected(false);
      return;
    }
    clickTimer.current = setTimeout(() => {
      clickTimer.current = null;
      setSelected(true);
    }, 250);
  }, [onOpen]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') onOpen();
    },
    [onOpen]
  );

  return (
    <button
      className={`desktop-icon ${selected ? 'selected' : ''}`}
      onClick={handleClick}
      onBlur={() => setSelected(false)}
      onKeyDown={handleKeyDown}
      aria-label={`Open ${icon.label}`}
      title={`${icon.label} (double-click to open)`}
    >
      <AppIcon type={icon.icon} size={64} />
      <span>{icon.label}</span>
    </button>
  );
}
