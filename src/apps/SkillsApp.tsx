export function SkillsApp() {
  const skills = {
    languagesAndTools: ['SQL', 'Python', 'pandas', 'NumPy', 'Tableau', 'Excel', 'Power BI', 'Git', 'Jupyter'],
    analytics: ['Data Cleaning', 'ETL', 'Statistical Analysis', 'Dashboard Design', 'A/B Testing', 'BI'],
    certifications: [
      { name: 'Google Data Analytics Professional Certificate', status: 'in-progress' },
      { name: 'Tableau Desktop Specialist', status: 'in-progress' },
    ],
    education: [{ school: 'George Mason University', degree: 'MS in Information Systems', detail: 'STEM-designated' }],
  };

  return (
    <div>
      {[
        { title: 'Languages & Tools', items: skills.languagesAndTools },
        { title: 'Analytics & Methods', items: skills.analytics },
      ].map((cat) => (
        <div key={cat.title} style={{ marginBottom: 14 }}>
          <h4 style={{ margin: '0 0 6px', fontSize: 12, background: '#000080', color: '#fff', padding: '2px 6px' }}>
            {cat.title}
          </h4>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, lineHeight: 1.6 }}>
            {cat.items.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      ))}
      <div style={{ marginBottom: 14 }}>
        <h4 style={{ margin: '0 0 6px', fontSize: 12, background: '#000080', color: '#fff', padding: '2px 6px' }}>
          Certifications
        </h4>
        <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11 }}>
          {skills.certifications.map((c) => (
            <li key={c.name}>{c.name} {c.status === 'in-progress' && <span style={{ color: '#888' }}>— In Progress</span>}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
