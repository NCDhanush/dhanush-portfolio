interface WelcomeBalloonProps {
  name: string;
  onClose: () => void;
}

export function WelcomeBalloon({ name, onClose }: WelcomeBalloonProps) {
  return (
    <div className="welcome-balloon">
      <button
        onClick={onClose}
        aria-label="Close welcome message"
        style={{
          position: 'absolute',
          top: 4,
          right: 6,
          background: 'transparent',
          border: 'none',
          fontSize: 14,
          cursor: 'pointer',
          color: '#666',
        }}
      >
        ×
      </button>
      <strong style={{ display: 'block', marginBottom: 6, fontSize: 13 }}>
        Welcome to {name} XP!
      </strong>
      Double-click desktop icons to explore my portfolio. Try the Chat app from
      the Start menu to ask questions about my background and skills.
    </div>
  );
}
