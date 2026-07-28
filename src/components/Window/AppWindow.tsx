import { useRef, useState, useCallback, useEffect } from 'react';
import type { WindowState } from '../../types';

interface AppWindowProps {
  window: WindowState;
  isActive?: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (width: number, height: number) => void;
  children: React.ReactNode;
}

export function AppWindow({
  window: win,
  isActive = true,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
  onResize,
  children,
}: AppWindowProps) {
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const resizeRef = useRef<{ startX: number; startY: number; origW: number; origH: number } | null>(null);
  const [interacting, setInteracting] = useState(false);

  const handleHeaderMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (win.isMaximized) return;
      e.preventDefault();
      onFocus();
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: win.position.x,
        origY: win.position.y,
      };
      setInteracting(true);
    },
    [win.isMaximized, win.position, onFocus]
  );

  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (win.isMaximized) return;
      e.preventDefault();
      e.stopPropagation();
      onFocus();
      resizeRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origW: win.size.width,
        origH: win.size.height,
      };
      setInteracting(true);
    },
    [win.isMaximized, win.size, onFocus]
  );

  useEffect(() => {
    if (!interacting) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (dragRef.current) {
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        onMove(
          Math.max(0, dragRef.current.origX + dx),
          Math.max(0, dragRef.current.origY + dy)
        );
      }
      if (resizeRef.current) {
        const dx = e.clientX - resizeRef.current.startX;
        const dy = e.clientY - resizeRef.current.startY;
        onResize(
          Math.max(280, resizeRef.current.origW + dx),
          Math.max(200, resizeRef.current.origH + dy)
        );
      }
    };

    const handleMouseUp = () => {
      dragRef.current = null;
      resizeRef.current = null;
      setInteracting(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [interacting, onMove, onResize]);

  if (!win.isOpen || win.isMinimized) return null;

  const style: React.CSSProperties = win.isMaximized
    ? { left: 0, top: 0, width: '100%', height: 'calc(100% - 30px)', zIndex: win.zIndex }
    : {
        left: win.position.x,
        top: win.position.y,
        width: win.size.width,
        height: win.size.height,
        zIndex: win.zIndex,
      };

  return (
    <div
      className={`xp-window-wrapper ${isActive ? '' : 'inactive'}`}
      style={style}
      onMouseDown={onFocus}
    >
      <div className="window">
        <div
          className="title-bar"
          onMouseDown={handleHeaderMouseDown}
          style={{ cursor: win.isMaximized ? 'default' : 'move', flexShrink: 0 }}
        >
          <div className="title-bar-text">{win.title}</div>
          <div className="title-bar-controls">
            <button aria-label="Minimize" onClick={onMinimize} />
            <button aria-label="Maximize" onClick={onMaximize} />
            <button aria-label="Close" onClick={onClose} />
          </div>
        </div>
        <div className="window-body">{children}</div>
      </div>
      {!win.isMaximized && (
        <div className="resize-handle" onMouseDown={handleResizeMouseDown} />
      )}
    </div>
  );
}
