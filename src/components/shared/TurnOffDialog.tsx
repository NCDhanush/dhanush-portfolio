import { BrandName, WindowsXpFlag } from './WindowsXpBrand';
import { WindowsRestartIcon } from './WindowsRestartIcon';

interface TurnOffDialogProps {
  open: boolean;
  onCancel: () => void;
  onRestart: () => void;
  onShutDown: () => void;
}

function ShutDownIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden>
      <rect x="2" y="2" width="44" height="44" rx="6" fill="#c41e1e" stroke="#fff" strokeWidth="1.5" />
      <circle cx="24" cy="26" r="9" fill="none" stroke="#fff" strokeWidth="3" />
      <line x1="24" y1="11" x2="24" y2="20" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function TurnOffDialog({ open, onCancel, onRestart, onShutDown }: TurnOffDialogProps) {
  if (!open) return null;

  return (
    <div className="turnoff-overlay" role="presentation" onClick={onCancel}>
      <div
        className="turnoff-dialog"
        role="dialog"
        aria-modal
        aria-labelledby="turnoff-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="turnoff-titlebar">
          <span id="turnoff-title" className="turnoff-titlebar-text">
            Turn off <BrandName variant="inline" />
          </span>
          <WindowsXpFlag width={18} />
        </div>

        <div className="turnoff-body">
          <button type="button" className="turnoff-action" onClick={onRestart}>
            <WindowsRestartIcon size={48} />
            <span>Restart</span>
          </button>
          <button type="button" className="turnoff-action" onClick={onShutDown}>
            <ShutDownIcon />
            <span>Shut Down</span>
          </button>
        </div>

        <div className="turnoff-footer">
          <button type="button" className="turnoff-cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
