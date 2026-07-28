import about from '../data/about.json';
import profile from '../data/profile.json';
import { AppIcon } from '../components/Desktop/AppIcon';
import type { AppId } from '../types';

interface AboutMeAppProps {
  onOpenApp?: (id: AppId) => void;
}

function NavBtn({ label, onClick, children }: { label: string; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button type="button" className="about-toolbar-btn" onClick={onClick} title={label} aria-label={label}>
      {children}
    </button>
  );
}

export function AboutMeApp({ onOpenApp }: AboutMeAppProps) {
  return (
    <div className="about-explorer">
      <div className="about-menubar">
        <span>File</span>
        <span>View</span>
        <span>Help</span>
      </div>

      <div className="about-toolbar">
        <div className="about-toolbar-nav">
          <button type="button" className="about-nav-btn" disabled aria-label="Back">
            ◀
          </button>
          <button type="button" className="about-nav-btn" disabled aria-label="Forward">
            ▶
          </button>
        </div>
        <div className="about-toolbar-sep" />
        <NavBtn label="My Projects" onClick={() => onOpenApp?.('projects')}>
          <AppIcon type="projects" size={22} />
          <span>My Projects</span>
        </NavBtn>
        <NavBtn label="My Resume" onClick={() => onOpenApp?.('resume')}>
          <AppIcon type="resume" size={22} />
          <span>My Resume</span>
        </NavBtn>
        <div className="about-toolbar-sep" />
        <div className="about-address-bar">
          <span className="about-address-label">Address</span>
          <span className="about-address-value">About Me</span>
          <button type="button" className="about-go-btn">
            Go
          </button>
        </div>
      </div>

      <div className="about-explorer-body">
        <aside className="about-sidebar">
          <div className="about-panel">
            <div className="about-panel-header">Social Links</div>
            <div className="about-panel-body">
              {about.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-sidebar-link"
                >
                  <span className="about-sidebar-link-icon" aria-hidden>
                    {link.icon === 'linkedin' ? 'in' : '⌂'}
                  </span>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="about-panel">
            <div className="about-panel-header">Skills</div>
            <div className="about-panel-body">
              {about.sidebarSkills.map((skill) => (
                <div key={skill.label} className="about-sidebar-item">
                  <span className="about-sidebar-item-icon" aria-hidden>
                    {skill.icon}
                  </span>
                  {skill.label}
                </div>
              ))}
            </div>
          </div>

          <div className="about-panel">
            <div className="about-panel-header">Software</div>
            <div className="about-panel-body">
              {about.software.map((item) => (
                <div key={item.label} className="about-sidebar-item">
                  <span className="about-sidebar-item-icon" aria-hidden>
                    {item.icon}
                  </span>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="about-main">
          <div className="about-watermark" aria-hidden>
            <svg viewBox="0 0 120 120" width="120" height="120">
              <rect x="20" y="15" width="70" height="90" rx="4" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              <path d="M30 35h50M30 50h40M30 65h45" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
              <path d="M75 75l20-20 8 8-20 20z" fill="rgba(255,255,255,0.2)" />
              <circle cx="88" cy="58" r="6" fill="rgba(255,255,255,0.15)" />
            </svg>
          </div>

          <h2 className="about-main-title">About Me</h2>

          <div className="about-sections">
            {about.paragraphs.map((text, i) => (
              <div key={i} className="about-section">
                <img
                  src="/avatar.png"
                  alt=""
                  className="about-section-avatar"
                  style={{ objectPosition: i % 2 === 0 ? 'center top' : 'center 20%' }}
                  draggable={false}
                />
                <p className="about-section-text">{text}</p>
              </div>
            ))}
          </div>

          <p className="about-footer-meta">
            {profile.location} · {profile.education.degree}, {profile.education.school}
          </p>
        </main>
      </div>
    </div>
  );
}
