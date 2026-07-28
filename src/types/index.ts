export type AppId =
  | 'about'
  | 'resume'
  | 'projects'
  | 'skills'
  | 'chat'
  | 'contact'
  | 'recycleBin';

export interface DesktopIcon {
  id: AppId;
  label: string;
  icon: string;
  pinned?: boolean;
}

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface FaqPair {
  keywords: string[];
  answer: string;
}

export interface FaqConfig {
  greeting: string;
  fallback: string;
  suggestions: string[];
  pairs: FaqPair[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string | null;
}

export interface Profile {
  name: string;
  brand: string;
  brandSuffix: string;
  osName: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  bio: string;
  education: {
    school: string;
    degree: string;
    designation: string;
    location: string;
  };
  certifications: Array<{
    name: string;
    status: string;
  }>;
}
