import profile from '../data/profile.json';

export function ResumeApp() {
  const handleDownload = () => {
    const content = `${profile.name}\n${profile.title} | ${profile.location}\n${profile.email}\n\n${profile.bio}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.name.replace(/\s/g, '_')}_Resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="app-menubar">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Document</span>
        <span>Help</span>
      </div>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: '0 0 4px', fontSize: 18 }}>{profile.name}</h2>
        <p style={{ margin: 0, color: '#444' }}>
          {profile.title} | {profile.location}
        </p>
      </div>
      <p style={{ margin: '0 0 12px', lineHeight: 1.6 }}>{profile.bio}</p>
      <p style={{ margin: '0 0 8px' }}>
        <strong>Education:</strong> {profile.education.degree} —{' '}
        {profile.education.school}
      </p>
      <p style={{ margin: '0 0 16px' }}>
        <strong>Skills:</strong> SQL, Python, Tableau, Excel, Power BI, ETL,
        Data Visualization
      </p>
      <button onClick={handleDownload}>💾 Download Resume</button>
    </div>
  );
}
