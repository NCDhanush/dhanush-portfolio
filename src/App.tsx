import { useState, useCallback } from 'react';

import { useIsMobile } from './hooks/useIsMobile';
import { useWindowManager } from './hooks/useWindowManager';
import { SoundProvider, useSound } from './hooks/useSound';
import { Desktop, getActiveWindowId } from './components/Desktop/Desktop';
import { Taskbar } from './components/Taskbar/Taskbar';
import { BootScreen } from './components/BootScreen/BootScreen';
import { LoginScreen } from './components/LoginScreen/LoginScreen';
import { WelcomeScreen } from './components/WelcomeScreen/WelcomeScreen';
import { WelcomeBalloon } from './components/WelcomeBalloon/WelcomeBalloon';
import { MobileView } from './components/Mobile/MobileView';
import { ShutdownScreen } from './components/ShutdownScreen/ShutdownScreen';
import { TurnOffDialog } from './components/shared/TurnOffDialog';
import { CrtOverlay } from './components/shared/CrtOverlay';
import type { AppId } from './types';

import 'xp.css/dist/XP.css';
import './styles/xp-theme.css';

const SESSION_KEY = 'dhanush_xp_logged_in';

type AppPhase = 'shutdown' | 'boot' | 'login' | 'welcome' | 'desktop';

function DesktopExperience({ onShutdown }: { onShutdown: () => void }) {
  const {
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    moveWindow,
    resizeWindow,
    restoreWindow,
  } = useWindowManager();
  const { soundEnabled, toggleSound, playSound } = useSound();
  const [showWelcome, setShowWelcome] = useState(true);
  const [showTurnOff, setShowTurnOff] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);

  const activeWindowId = getActiveWindowId(windows);

  const handleOpen = useCallback(
    (id: AppId) => {
      playSound('open');
      openWindow(id);
    },
    [openWindow, playSound]
  );

  const handleClose = useCallback(
    (id: AppId) => {
      playSound('close');
      closeWindow(id);
    },
    [closeWindow, playSound]
  );

  const handleTaskClick = useCallback(
    (id: AppId) => {
      const win = windows.find((w) => w.id === id);
      if (!win) {
        openWindow(id);
        return;
      }
      if (win.isMinimized || activeWindowId === id) {
        restoreWindow(id);
      } else {
        minimizeWindow(id);
      }
    },
    [windows, activeWindowId, openWindow, restoreWindow, minimizeWindow]
  );

  const handleRestart = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    onShutdown();
  }, [onShutdown]);

  const handleLogOff = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    onShutdown();
  }, [onShutdown]);

  const handleQuickStart = useCallback(() => {
    handleOpen('about');
    handleOpen('projects');
  }, [handleOpen]);

  return (
    <>
      <Desktop
        windows={windows}
        activeWindowId={activeWindowId}
        onOpen={handleOpen}
        onClose={handleClose}
        onMinimize={minimizeWindow}
        onMaximize={maximizeWindow}
        onFocus={focusWindow}
        onMove={moveWindow}
        onResize={resizeWindow}
      />
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        soundEnabled={soundEnabled}
        crtEnabled={crtEnabled}
        onToggleCrt={() => setCrtEnabled((enabled) => !enabled)}
        onToggleSound={toggleSound}
        onStartMenuOpen={handleOpen}
        onTaskClick={handleTaskClick}
        onRestart={handleLogOff}
        onTurnOffComputer={() => setShowTurnOff(true)}
        onQuickStart={handleQuickStart}
        onShowWelcome={() => setShowWelcome(true)}
      />
      {showWelcome && (
        <WelcomeBalloon name="Dhanush" onClose={() => setShowWelcome(false)} />
      )}
      <TurnOffDialog
        open={showTurnOff}
        onCancel={() => setShowTurnOff(false)}
        onRestart={handleRestart}
        onShutDown={handleRestart}
      />
      {crtEnabled && <CrtOverlay />}
    </>
  );
}

function AppContent() {
  const isMobile = useIsMobile();
  const { playSound } = useSound();
  const [phase, setPhase] = useState<AppPhase>('boot');

  const handleBootComplete = useCallback(() => {
    if (sessionStorage.getItem(SESSION_KEY) === 'true') {
      setPhase('desktop');
    } else {
      setPhase('login');
    }
  }, []);

  const handleLogin = useCallback(() => {
    sessionStorage.setItem(SESSION_KEY, 'true');
    playSound('startup');
    setPhase('welcome');
  }, [playSound]);

  const handleWelcomeComplete = useCallback(() => {
    setPhase('desktop');
  }, []);

  const handleRestart = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setPhase('shutdown');
  }, []);

  const handleShutdownComplete = useCallback(() => {
    setPhase('boot');
  }, []);

  if (phase === 'shutdown') {
    return <ShutdownScreen onComplete={handleShutdownComplete} />;
  }

  if (phase === 'boot') {
    return <BootScreen onComplete={handleBootComplete} />;
  }

  if (phase === 'login') {
    return <LoginScreen onLogin={handleLogin} onRestart={handleRestart} />;
  }

  if (phase === 'welcome') {
    return <WelcomeScreen onComplete={handleWelcomeComplete} />;
  }

  if (isMobile) {
    return <MobileView />;
  }

  return <DesktopExperience onShutdown={() => setPhase('shutdown')} />;
}

export default function App() {
  return (
    <SoundProvider>
      <AppContent />
    </SoundProvider>
  );
}
