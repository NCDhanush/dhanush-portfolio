import { useState, useEffect } from 'react';
import type { AppId, WindowState } from '../../types';
import { ALL_ICONS } from '../../config/desktop';
import { AppIcon } from '../Desktop/AppIcon';
import { BrandName, WindowsXpFlag } from '../shared/WindowsXpBrand';
import { SystemTray } from './SystemTray';

function StartButtonImg() {
  return (
    <div className="start-btn-face">
      <WindowsXpFlag width={22} />
      <span className="start-btn-label">start</span>
    </div>
  );
}

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: AppId | null;
  soundEnabled: boolean;
  crtEnabled: boolean;
  onToggleCrt: () => void;
  onToggleSound: () => void;
  onStartMenuOpen: (id: AppId) => void;
  onTaskClick: (id: AppId) => void;
  onRestart: () => void;
  onTurnOffComputer: () => void;
  onQuickStart: () => void;
  onShowWelcome: () => void;
}

export function Taskbar({
  windows,
  activeWindowId,
  soundEnabled,
  crtEnabled,
  onToggleCrt,
  onToggleSound,
  onStartMenuOpen,
  onTaskClick,
  onRestart,
  onTurnOffComputer,
  onQuickStart,
  onShowWelcome,
}: TaskbarProps) {
  const [startOpen, setStartOpen] = useState(false);

  useEffect(() => {
    if (!startOpen) return;
    const close = () => setStartOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [startOpen]);

  const openWindows = windows.filter((w) => w.isOpen);

  return (
    <div className="taskbar">
      <div style={{ position: 'relative' }}>
        <button
          className={`start-btn ${startOpen ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setStartOpen((v) => !v);
          }}
          aria-label="Open Start Menu"
        >
          <StartButtonImg />
        </button>

        {startOpen && (
          <div className="start-menu" onClick={(e) => e.stopPropagation()}>
            <div className="start-menu-sidebar">
              <BrandName variant="inline" />
            </div>
            <div className="start-menu-panel">
              {ALL_ICONS.map((icon) => (
                <button
                  key={icon.id}
                  className="start-menu-item"
                  onClick={() => {
                    onStartMenuOpen(icon.id);
                    setStartOpen(false);
                  }}
                >
                  <AppIcon type={icon.icon} size={20} />
                  {icon.label}
                </button>
              ))}
              <div className="start-menu-sep" />
              <button className="start-menu-item" onClick={onRestart}>
                Log Off <BrandName variant="inline" />
              </button>
              <button className="start-menu-item" onClick={onTurnOffComputer}>
                Turn Off Computer...
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="taskbar-band">
        {ALL_ICONS.filter((i) => i.pinned).map((icon) => {
          const win = openWindows.find((w) => w.id === icon.id);
          const isActive = activeWindowId === icon.id && !win?.isMinimized;
          return (
            <button
              key={`pinned-${icon.id}`}
              className={`taskbar-item icon-only ${isActive ? 'active' : ''}`}
              onClick={() => onTaskClick(icon.id)}
              title={icon.label}
            >
              <AppIcon type={icon.icon} size={15} />
            </button>
          );
        })}
        {openWindows
          .filter((win) => !ALL_ICONS.find((i) => i.id === win.id)?.pinned)
          .map((win) => {
            const icon = ALL_ICONS.find((i) => i.id === win.id);
            const isActive = activeWindowId === win.id && !win.isMinimized;
            return (
              <button
                key={win.id}
                className={`taskbar-item ${isActive ? 'active' : ''}`}
                onClick={() => onTaskClick(win.id)}
                title={win.title}
              >
                {icon && <AppIcon type={icon.icon} size={15} />}
                <span>{win.title}</span>
              </button>
            );
          })}
      </div>

      <SystemTray
        soundEnabled={soundEnabled}
        crtEnabled={crtEnabled}
        onToggleSound={onToggleSound}
        onToggleCrt={onToggleCrt}
        onShowWelcome={onShowWelcome}
        onQuickStart={onQuickStart}
        onOpenChat={() => onStartMenuOpen('chat')}
      />
    </div>
  );
}
