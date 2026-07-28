import type { AppId, DesktopIcon } from '../types';

/** Primary icons shown on the desktop (like mitchivin.com) */
export const DESKTOP_ICONS: DesktopIcon[] = [
  { id: 'about', label: 'About Me', icon: 'about' },
  { id: 'resume', label: 'My Resume', icon: 'resume' },
  { id: 'projects', label: 'My Projects', icon: 'projects' },
  { id: 'contact', label: 'Contact Me', icon: 'contact' },
];

/** Additional apps accessible via Start menu */
export const START_MENU_ICONS: DesktopIcon[] = [
  { id: 'skills', label: 'Skills', icon: 'skills' },
  { id: 'chat', label: 'Chat', icon: 'chat', pinned: true },
  { id: 'recycleBin', label: 'Recycle Bin', icon: 'recycle' },
];

export const ALL_ICONS: DesktopIcon[] = [...DESKTOP_ICONS, ...START_MENU_ICONS];

export const APP_TITLES: Record<AppId, string> = {
  about: 'About Me',
  resume: 'My Resume - Adobe Reader',
  projects: 'My Projects - Internet Explorer',
  skills: 'Skills',
  chat: 'Chat',
  contact: 'Contact Me - Outlook Express',
  recycleBin: 'Recycle Bin',
};

export const DEFAULT_WINDOW_SIZES: Record<AppId, { width: number; height: number }> = {
  about: { width: 820, height: 560 },
  resume: { width: 680, height: 540 },
  projects: { width: 720, height: 480 },
  skills: { width: 440, height: 420 },
  chat: { width: 400, height: 500 },
  contact: { width: 620, height: 480 },
  recycleBin: { width: 380, height: 320 },
};

export const DEFAULT_WINDOW_POSITIONS: Record<AppId, { x: number; y: number }> = {
  about: { x: 60, y: 30 },
  resume: { x: 100, y: 50 },
  projects: { x: 80, y: 40 },
  skills: { x: 140, y: 60 },
  chat: { x: 50, y: 25 },
  contact: { x: 120, y: 70 },
  recycleBin: { x: 180, y: 90 },
};
