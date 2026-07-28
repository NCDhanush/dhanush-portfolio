import recycleBin from '../data/recycleBin.json';

export function RecycleBinApp() {
  return (
    <div>
      <p style={{ margin: '0 0 10px', fontSize: 11, color: '#555' }}>
        🗑️ Retired projects and digital artifacts
      </p>
      {recycleBin.map((item) => (
        <div key={item.name} style={{ display: 'flex', gap: 8, padding: 6, borderBottom: '1px solid #ddd', fontSize: 11 }}>
          <span>📄</span>
          <div>
            <strong>{item.name}</strong>
            <div style={{ fontSize: 10, opacity: 0.8 }}>{item.description} ({item.year})</div>
          </div>
        </div>
      ))}
      <p style={{ marginTop: 16, fontSize: 10, color: '#888', textAlign: 'center' }}>
        These files cannot be restored. They live here forever. 💀
      </p>
    </div>
  );
}
