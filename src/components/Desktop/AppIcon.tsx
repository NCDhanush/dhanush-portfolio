import type { ReactNode } from 'react';

interface AppIconProps {
  type: string;
  size?: number;
}

/** Desktop program icons (from reference XP portfolio style) */
const DESKTOP_ICON_SRC: Record<string, string> = {
  about: '/icons/about.webp',
  resume: '/icons/resume.webp',
  projects: '/icons/projects.webp',
  contact: '/icons/contact.webp',
};

function IconWrap({ size, children }: { size: number; children: ReactNode }) {
  return (
    <span
      className="app-icon"
      style={{ width: size, height: size, display: 'inline-flex', lineHeight: 0 }}
      role="img"
      aria-hidden
    >
      {children}
    </span>
  );
}

function FallbackSvg({ type, size }: { type: string; size: number }) {
  const icons: Record<string, ReactNode> = {
    skills: (
      <svg width={size} height={size} viewBox="0 0 48 48">
        <rect x="6" y="6" width="36" height="36" rx="3" fill="#d4d0c8" stroke="#808080" strokeWidth="1" />
        <circle cx="24" cy="24" r="12" fill="none" stroke="#245edc" strokeWidth="2.5" />
        <line x1="24" y1="12" x2="24" y2="36" stroke="#245edc" strokeWidth="2" />
        <line x1="12" y1="24" x2="36" y2="24" stroke="#245edc" strokeWidth="2" />
      </svg>
    ),
    chat: (
      <svg width={size} height={size} viewBox="0 0 48 48">
        <rect x="4" y="6" width="40" height="28" rx="4" fill="#fff" stroke="#808080" strokeWidth="1" />
        <rect x="4" y="6" width="40" height="8" rx="4" fill="#245edc" />
        <circle cx="14" cy="24" r="2.5" fill="#245edc" />
        <circle cx="24" cy="24" r="2.5" fill="#245edc" />
        <circle cx="34" cy="24" r="2.5" fill="#245edc" />
      </svg>
    ),
    recycle: (
      <svg width={size} height={size} viewBox="0 0 48 48">
        <rect x="12" y="14" width="24" height="28" rx="2" fill="#c0c0c0" stroke="#606060" strokeWidth="1" />
        <rect x="14" y="10" width="20" height="6" rx="2" fill="#a8a8a8" stroke="#606060" strokeWidth="1" />
        <line x1="18" y1="20" x2="18" y2="36" stroke="#505050" strokeWidth="2" />
        <line x1="24" y1="20" x2="24" y2="36" stroke="#505050" strokeWidth="2" />
        <line x1="30" y1="20" x2="30" y2="36" stroke="#505050" strokeWidth="2" />
      </svg>
    ),
  };

  return <>{icons[type] ?? icons.skills}</>;
}

export function AppIcon({ type, size = 32 }: AppIconProps) {
  const src = DESKTOP_ICON_SRC[type];

  if (src) {
    return (
      <IconWrap size={size}>
        <img
          src={src}
          alt=""
          width={size}
          height={size}
          draggable={false}
          style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
        />
      </IconWrap>
    );
  }

  return (
    <IconWrap size={size}>
      <FallbackSvg type={type} size={size} />
    </IconWrap>
  );
}
