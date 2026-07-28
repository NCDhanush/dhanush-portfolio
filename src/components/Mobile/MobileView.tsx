import { useState } from 'react';
import { ALL_ICONS } from '../../config/desktop';
import { AppIcon } from '../Desktop/AppIcon';
import { renderAppContent } from '../../apps';
import type { AppId } from '../../types';

export function MobileView() {
  const [activeApp, setActiveApp] = useState<AppId | null>(null);

  if (activeApp) {
    const icon = ALL_ICONS.find((i) => i.id === activeApp);
    return (
      <div style={{ position: 'fixed', inset: 0, background: '#c0c0c0', zIndex: 1000, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: '#000080', color: '#fff' }}>
          <button onClick={() => setActiveApp(null)} style={{ minWidth: 60 }}>← Back</button>
          {icon && <AppIcon type={icon.icon} size={20} />}
          {icon?.label}
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 12, fontSize: 12 }}>{renderAppContent(activeApp)}</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#008080', padding: 16 }}>
      <div style={{ textAlign: 'center', color: '#fff', marginBottom: 20 }}>
        <h1 style={{ margin: '0 0 4px', fontSize: 20 }}>Dhanush NC</h1>
        <p style={{ margin: 0, fontSize: 13 }}>Information Systems Graduate Portfolio</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        {ALL_ICONS.map((icon) => (
          <button
            key={icon.id}
            onClick={() => setActiveApp(icon.id)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              padding: '16px 12px', background: '#c0c0c0', border: '2px outset #dfdfdf', cursor: 'pointer', fontSize: 12,
            }}
          >
            <AppIcon type={icon.icon} size={36} />
            <span>{icon.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
