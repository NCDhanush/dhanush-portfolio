import { useState } from 'react';
import profile from '../../data/profile.json';
import { XpBrandBlock } from '../shared/WindowsXpBrand';
import { WindowsRestartIcon } from '../shared/WindowsRestartIcon';
import { TurnOffDialog } from '../shared/TurnOffDialog';

interface LoginScreenProps {
  onLogin: () => void;
  onRestart: () => void;
}

export function LoginScreen({ onLogin, onRestart }: LoginScreenProps) {
  const [showTurnOff, setShowTurnOff] = useState(false);
  const [profileHover, setProfileHover] = useState(false);

  const handleShutDown = () => {
    sessionStorage.removeItem('dhanush_xp_logged_in');
    window.location.reload();
  };

  return (
    <div id="login-screen" className={showTurnOff ? 'login-screen--dimmed' : ''}>
      <div className="login-inner">
        <div className="login-center">
          <div className="login-divider" />

          <div className="login-left">
            <XpBrandBlock flagWidth={110} />
            <p className="login-instruction">
              To begin, click on {profile.name} to log in
            </p>
          </div>

          <div
            className="login-right"
            onMouseEnter={() => setProfileHover(true)}
            onMouseLeave={() => setProfileHover(false)}
          >
            <button
              className={`login-user-card ${profileHover ? 'login-user-card--active' : ''}`}
              onClick={onLogin}
              aria-label={`Log in as ${profile.name}`}
            >
              <img
                src="/avatar.png"
                alt={profile.name}
                className="login-avatar-img"
              />
              <div>
                <div className="login-user-name">{profile.name}</div>
                <div className="login-user-title">{profile.title}</div>
              </div>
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
        onShutDown={handleShutDown}
      />
    </div>
  );
}
