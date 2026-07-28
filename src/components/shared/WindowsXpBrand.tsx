import profile from '../../data/profile.json';

const XP_LOGO_SRC = '/windows-xp-logo.png';

interface WindowsXpFlagProps {
  width?: number;
  className?: string;
}

export function WindowsXpFlag({ width = 80, className }: WindowsXpFlagProps) {
  return (
    <img
      src={XP_LOGO_SRC}
      alt=""
      aria-hidden
      className={className}
      width={width}
      style={{ width, height: 'auto', display: 'block', objectFit: 'contain' }}
      draggable={false}
    />
  );
}

interface BrandNameProps {
  variant?: 'login' | 'boot' | 'inline';
  /** All-white text (e.g. restart footer button) */
  mono?: boolean;
  className?: string;
}

/** Dhanush + xp — classic Windows XP branding */
export function BrandName({ variant = 'login', mono = false, className }: BrandNameProps) {
  return (
    <span
      className={[
        'xp-brand-name',
        variant === 'boot' ? 'xp-brand-name--boot' : '',
        variant === 'inline' ? 'xp-brand-name--inline' : '',
        mono ? 'xp-brand-name--mono' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="xp-brand-main">{profile.brand}</span>
      <span className="xp-brand-xp" aria-hidden>
        {profile.brandSuffix}
      </span>
    </span>
  );
}

interface XpBrandBlockProps {
  flagWidth?: number;
  variant?: 'login' | 'boot';
}

/** Logo centered, Dhanushxp, title below */
export function XpBrandBlock({ flagWidth = 110, variant = 'login' }: XpBrandBlockProps) {
  return (
    <div className={`xp-brand-block ${variant === 'boot' ? 'xp-brand-block--boot' : ''}`}>
      <WindowsXpFlag width={flagWidth} className="xp-brand-flag" />
      <img
        src="/brand-wordmark.svg"
        alt={`${profile.brand}${profile.brandSuffix}`}
        className="xp-brand-wordmark"
        draggable={false}
      />
      <div className="xp-brand-title">{profile.title}</div>
    </div>
  );
}
