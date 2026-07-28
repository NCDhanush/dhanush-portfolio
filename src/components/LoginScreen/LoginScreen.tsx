import { useState, type CSSProperties } from 'react';
import profile from '../../data/profile.json';
import { useProximity } from '../../hooks/useProximity';
import { XpBrandBlock } from '../shared/WindowsXpBrand';
import { WindowsRestartIcon } from '../shared/WindowsRestartIcon';
import { TurnOffDialog } from '../shared/TurnOffDialog';

interface LoginScreenProps {
  onLogin: () => void;
  onRestart: () => void;
}

export function LoginScreen({ onLogin, onRestart }: LoginScreenProps) {
  const [showTurnOff, setShowTurnOff] = useState(false);
  const { ref: profileRef, proximity, magnet } = useProximity<HTMLButtonElement>({ radius: 240 });

  const cardStyle = {
    '--profile-proximity': proximity,
    '--magnet-x': magnet.x,
    '--magnet-y': magnet.y,
  } as CSSProperties;

  return (
    <div id="login-screen" className={showTurnOff ? 'login-screen--dimmed' : ''}>
      <div className="login-inner">
        <div className="login-center">
          <div className="login-divider" />

          <div className="login-left">
            <XpBrandBlock flagWidth={110} />
            <p className="login-instruction">
              To begin, click on <span className="login-instruction-name">{profile.name}</span> to log in
            </p>
          </div>

          <div className="login-right">
            <button
              ref={profileRef}
              className={`login-user-card ${proximity > 0.12 ? 'login-user-card--near' : ''}`}
              style={cardStyle}
              onClick={onLogin}
              aria-label={`Log in as ${profile.name}`}
            >
              <span className="login-user-card__avatar">
                <img
                  src="/avatar.png"
                  alt={profile.name}
                  className="login-avatar-img"
                />
              </span>
              <span className="login-user-text">
                <span className="login-user-name">{profile.name}</span>
                <span className="login-user-title">{profile.title}</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      <button className="login-bottom-left" onClick={() => setShowTurnOff(true)}>
        <WindowsRestartIcon size={22} />
        Restart {profile.osName}
      </button>

      <div className="login-bottom-right">
        After you log on, the system&apos;s yours to explore. Every detail has been
        designed with a purpose.
      </div>

      <TurnOffDialog
        open={showTurnOff}
        onCancel={() => setShowTurnOff(false)}
        onRestart={() => {
          setShowTurnOff(false);
          onRestart();
        }}
        onShutDown={() => {
          setShowTurnOff(false);
          onRestart();
        }}
      />
    </div>
  );
}
