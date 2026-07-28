import { useState, useCallback, useRef } from 'react';
import type { AppId, WindowState } from '../types';
import {
  APP_TITLES,
  DEFAULT_WINDOW_SIZES,
  DEFAULT_WINDOW_POSITIONS,
} from '../config/desktop';

function createWindowState(id: AppId, zIndex: number): WindowState {
  return {
    id,
    title: APP_TITLES[id],
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex,
    position: { ...DEFAULT_WINDOW_POSITIONS[id] },
    size: { ...DEFAULT_WINDOW_SIZES[id] },
  };
}

export function useWindowManager() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const zIndexRef = useRef(100);

  const openWindow = useCallback((id: AppId) => {
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        zIndexRef.current += 1;
        return prev.map((w) =>
          w.id === id
            ? { ...w, isOpen: true, isMinimized: false, zIndex: zIndexRef.current }
            : w
        );
      }
      zIndexRef.current += 1;
      return [...prev, createWindowState(id, zIndexRef.current)];
    });
  }, []);

  const closeWindow = useCallback((id: AppId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
  }, []);

  const maximizeWindow = useCallback((id: AppId) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized, isMinimized: false } : w
      )
    );
  }, []);

  const focusWindow = useCallback((id: AppId) => {
    zIndexRef.current += 1;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, zIndex: zIndexRef.current, isMinimized: false }
          : w
      )
    );
  }, []);

  const moveWindow = useCallback((id: AppId, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, position: { x, y } } : w))
    );
  }, []);

  const resizeWindow = useCallback(
    (id: AppId, width: number, height: number) => {
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, size: { width, height } } : w))
      );
    },
    []
  );

  const restoreWindow = useCallback((id: AppId) => {
    zIndexRef.current += 1;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, isMinimized: false, zIndex: zIndexRef.current }
          : w
      )
    );
  }, []);

  return {
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    moveWindow,
    resizeWindow,
    restoreWindow,
  };
}
