export function HerdDashboard({ herd }: { herd: string }) {
  const stats = [
    'Total Animals',
    'Females',
    'Males',
    'Heifers',
    'Colostrum-Heifer',
    'Colostrum',
    'In Milk',
    'Dry'
  ];

  return (
    <>
      <div className="dashboard-grid">
        {stats.map((item) => (
          <div className="stat-card" key={item}>
            <div className="label">{item}</div>
            <div className="value">0</div>
          </div>
        ))}
      </div>

      <div className="content-grid">
        <section className="card panel">
          <h3>Herd Registry</h3>
          <label className="field-label" htmlFor="search">Search</label>
          <input id="search" className="text-input" placeholder="Search by tag number" />
          <div className="toggle-row">
            <button className="pill active">Current Herd</button>
            <button className="pill">Archive</button>
          </div>
          <div className="registry-columns">
            <div>
              <strong>Females</strong>
              <div className="mini-card" style={{ marginTop: 10 }}>
                <span className="muted">No female animals in current herd.</span>
              </div>
            </div>
            <div>
              <strong>Males</strong>
              <div className="mini-card" style={{ marginTop: 10 }}>
                <span className="muted">No male animals in current herd.</span>
              </div>
            </div>
          </div>
          <div className="notice">Active herd selected: {herd}</div>
        </section>

        <section className="card panel">
          <h3>Selected Animal Preview</h3>
          <p className="preview-empty">No animal selected.</p>
        </section>
      </div>
    </>
  );
}
