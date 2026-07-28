import projects from '../data/projects.json';
import type { Project } from '../types';

function ProjectItem({ project }: { project: Project }) {
  return (
    <div style={{ border: '1px solid #808080', padding: 10, background: 'white', marginBottom: 10 }}>
      <h4 style={{ margin: '0 0 6px', fontSize: 13 }}>📊 {project.title}</h4>
      <p style={{ margin: 0, fontSize: 11, lineHeight: 1.4 }}>{project.description}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
        {project.tech.map((t) => (
          <span key={t} style={{ background: '#316ac5', color: 'white', fontSize: 10, padding: '1px 6px', borderRadius: 2 }}>
            {t}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        <button onClick={() => window.open(project.github, '_blank', 'noopener')}>GitHub</button>
        {project.demo && (
          <button onClick={() => window.open(project.demo!, '_blank', 'noopener')}>Live Demo</button>
        )}
      </div>
    </div>
  );
}

export function ProjectsApp() {
  return (
    <div>
      <div className="ie-toolbar">
        <span>←</span>
        <span>→</span>
        <span>🏠</span>
        <div className="ie-address">
          <span style={{ color: '#666' }}>Address</span>
          <span>https://dhanushnc.com/projects</span>
        </div>
        <span>Go</span>
      </div>
      {(projects as Project[]).map((p) => (
        <ProjectItem key={p.id} project={p} />
      ))}
    </div>
  );
}
