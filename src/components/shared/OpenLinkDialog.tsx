import { useEffect, useRef } from 'react';
import { openExternalLink } from '../../utils/openExternalLink';

interface OpenLinkDialogProps {
  open: boolean;
  linkLabel: string;
  url: string;
  onCancel: () => void;
  onConfirm?: () => void;
  icon?: React.ReactNode;
}

function LinkedInDialogIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="4" fill="#0a66c2" />
      <path
        fill="#fff"
        d="M7.5 12.5h4v12h-4v-12zm2-5.25a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6zM13.5 12.5h3.8v1.65h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07v7.33h-4v-6.5c0-1.55-.03-3.55-2.17-3.55-2.17 0-2.5 1.7-2.5 3.45v6.6h-4v-12z"
      />
    </svg>
  );
}

export function OpenLinkDialog({
  open,
  linkLabel,
  url,
  onCancel,
  onConfirm,
  icon,
}: OpenLinkDialogProps) {
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    confirmRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    } else {
      openExternalLink(url);
    }
    onCancel();
  };

  return (
    <div className="open-link-overlay" role="presentation" onClick={onCancel}>
      <div
        className="open-link-dialog"
        role="dialog"
        aria-modal
        aria-labelledby="open-link-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="open-link-titlebar">
          <span id="open-link-title" className="open-link-titlebar-text">
            Open Link
          </span>
          <button
            type="button"
            className="open-link-close"
            aria-label="Close"
            onClick={onCancel}
          >
            ×
          </button>
        </div>

        <div className="open-link-body">
          <div className="open-link-icon">{icon ?? <LinkedInDialogIcon />}</div>
          <p className="open-link-message">
            Are you sure you want to open &quot;{linkLabel}&quot;?
          </p>
        </div>

        <div className="open-link-footer">
          <button type="button" className="open-link-btn" onClick={onCancel}>
            Cancel
          </button>
          <button
            ref={confirmRef}
            type="button"
            className="open-link-btn open-link-btn--primary"
            onClick={handleConfirm}
          >
            Visit LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
}
