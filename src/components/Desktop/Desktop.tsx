import { DESKTOP_ICONS } from '../../config/desktop';
import { DesktopIcon } from './DesktopIcon';
import { AppWindow } from '../Window/AppWindow';
import { renderAppContent } from '../../apps';
import type { WindowState, AppId } from '../../types';

interface DesktopProps {
  windows: WindowState[];
  activeWindowId: AppId | null;
  onOpen: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onMaximize: (id: AppId) => void;
  onFocus: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
  onResize: (id: AppId, w: number, h: number) => void;
}

export function Desktop({
  windows,
  activeWindowId,
  onOpen,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
  onResize,
}: DesktopProps) {
  return (
    <div
      className="desktop"
      style={{ backgroundImage: 'url(/wallpaper.jpg)' }}
    >
      <div className="desktop-icons">
        {DESKTOP_ICONS.map((icon) => (
          <DesktopIcon key={icon.id} icon={icon} onOpen={() => onOpen(icon.id)} />
        ))}
      </div>

      <div className="windows-layer">
        {windows.map((win) => (
          <AppWindow
            key={win.id}
            window={win}
            isActive={activeWindowId === win.id}
            onClose={() => onClose(win.id)}
            onMinimize={() => onMinimize(win.id)}
            onMaximize={() => onMaximize(win.id)}
            onFocus={() => onFocus(win.id)}
            onMove={(x, y) => onMove(win.id, x, y)}
            onResize={(w, h) => onResize(win.id, w, h)}
          >
            {renderAppContent(win.id, { openApp: onOpen })}
          </AppWindow>
        ))}
      </div>
    </div>
  );
}

export function getActiveWindowId(windows: WindowState[]): AppId | null {
  if (windows.length === 0) return null;
  return (
    [...windows]
      .filter((w) => w.isOpen && !w.isMinimized)
      .sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null
  );
}
