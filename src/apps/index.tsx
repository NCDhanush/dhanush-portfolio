import type { AppId } from '../types';
import { AboutMeApp } from './AboutMeApp';
import { ResumeApp } from '../apps/ResumeApp';
import { ProjectsApp } from '../apps/ProjectsApp';
import { SkillsApp } from '../apps/SkillsApp';
import { ChatApp } from '../apps/ChatApp';
import { ContactApp } from '../apps/ContactApp';
import { RecycleBinApp } from '../apps/RecycleBinApp';

export interface AppActions {
  openApp: (id: AppId) => void;
}

export function renderAppContent(id: AppId, actions?: AppActions): React.ReactNode {
  switch (id) {
    case 'about':
      return <AboutMeApp onOpenApp={actions?.openApp} />;
    case 'resume':
      return <ResumeApp />;
    case 'projects':
      return <ProjectsApp />;
    case 'skills':
      return <SkillsApp />;
    case 'chat':
      return <ChatApp />;
    case 'contact':
      return <ContactApp />;
    case 'recycleBin':
      return <RecycleBinApp />;
    default:
      return null;
  }
}
